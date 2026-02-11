# Capacitor Android 应用 HTTP 请求问题排查指南

## 问题描述

将 Web 应用通过 Capacitor 打包为 Android APK 后，运行时提示 `Failed to fetch` 或 `HTTP Error 400`，但在本地浏览器中测试 API 完全正常。

**环境信息**：

- Android SDK: Android 15
- API 地址: HTTP（非 HTTPS）
- Capacitor 版本: 最新版

---

## 问题根因

1. **Android 网络安全策略**：从 Android 9 (API 28) 开始，默认禁止明文 HTTP 流量
2. **Capacitor WebView 限制**：需要额外配置允许访问外部 HTTP API
3. **API 模式不匹配**：某些 API（如 Dify Agent）不支持 `blocking` 模式，必须使用 `streaming`

---

## 解决方案

### 第一步：修改 AndroidManifest.xml（手动修改）

在 `android/app/src/main/AndroidManifest.xml` 的 `<application>` 标签中添加：

```xml
<application
    android:allowBackup="true"
    android:icon="@mipmap/ic_launcher"
    android:label="@string/app_name"
    android:roundIcon="@mipmap/ic_launcher_round"
    android:supportsRtl="true"
    android:theme="@style/AppTheme"
    android:usesCleartextTraffic="true"
    android:networkSecurityConfig="@xml/network_security_config">
```

> [!IMPORTANT]
> 必须添加 `android:usesCleartextTraffic="true"` 和 `android:networkSecurityConfig="@xml/network_security_config"`

---

### 第二步：创建网络安全配置文件（手动创建）

创建文件：`android/app/src/main/res/xml/network_security_config.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<network-security-config>
    <!-- 允许所有明文 HTTP 流量 -->
    <base-config cleartextTrafficPermitted="true">
        <trust-anchors>
            <certificates src="system" />
        </trust-anchors>
    </base-config>

    <!-- 如果只想允许特定域名，使用以下配置 -->
    <!-- 
    <domain-config cleartextTrafficPermitted="true">
        <domain includeSubdomains="true">your-api-domain.com</domain>
    </domain-config>
    -->
</network-security-config>
```

---

### 第三步：更新 capacitor.config.ts（手动修改）

```typescript
import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.example.app',
  appName: 'your-app-name',
  webDir: 'dist',
  server: {
    // 允许访问所有外部 HTTP 主机
    cleartext: true,
    // 允许从任何来源的请求
    allowNavigation: ['*']
  },
  android: {
    // 允许混合内容（HTTPS 页面加载 HTTP 资源）
    allowMixedContent: true
  }
};

export default config;
```

---

### 第四步：使用 CapacitorHttp 进行原生 HTTP 请求

由于 WebView 的 `fetch` API 在 Android 上访问外部 HTTP 仍可能受限，使用 Capacitor 内置的原生 HTTP 客户端可以完全绕过这些限制。

#### 生成 chatService.ts 的 Prompt

```
请帮我生成一个 TypeScript 的 chatService 模块，要求如下：

1. 文件位置：services/chatService.ts
2. 依赖：
   - 从 '../constants' 导入 API_KEY, API_URL, USER_ID
   - 从 '../types' 导入 StreamResponseEvent
   - 从 '@capacitor/core' 导入 Capacitor, CapacitorHttp

3. 定义 StreamCallbacks 接口：
   - onMessage: (chunk: string) => void
   - onMessageReplace: (content: string) => void
   - onConversationId: (id: string) => void
   - onError: (error: string) => void
   - onComplete: () => void

4. 实现两个内部函数：

A. sendMessageNative（用于 Android/iOS 原生平台）：
   - 使用 CapacitorHttp.request() 发送 POST 请求
   - 请求体包含：inputs={}, query, response_mode='streaming', user, files=[]
   - 【重要】conversation_id 只有非空时才添加到请求体
   - 设置 responseType: 'text' 以获取 SSE 原始文本
   - 解析 SSE 响应：遍历每行，找到以 'data: ' 开头的行，解析 JSON
   - 累积 event='message' 或 'agent_message' 中的 answer 字段
   - event='message_replace' 时替换完整答案
   - event='error' 时抛出错误
   - 最后调用 onMessage(fullAnswer) 和 onComplete()

B. sendMessageWeb（用于浏览器）：
   - 使用 fetch() 发送 POST 请求
   - 使用 ReadableStream 实时读取 SSE 流
   - 逐块解析并立即回调 onMessage

5. 导出 sendMessageStream 函数：
   - 使用 Capacitor.isNativePlatform() 判断平台
   - 原生平台调用 sendMessageNative
   - 浏览器调用 sendMessageWeb

6. 关键注意事项：
   - response_mode 必须是 'streaming'（不是 'blocking'）
   - conversation_id 为空字符串时不要发送该字段
   - CapacitorHttp 不支持实时流式，会等待完整响应后返回
```

---

### 第五步：构建和部署命令

```bash
# 1. 构建前端
npm run build

npm install @capacitor/core @capacitor/cli @capacitor/android

npx cap init



# 2. 同步到 Android 工程
npx cap sync

# 3. 编译 APK
cd android
.\gradlew assembleDebug

# APK 输出位置
# android/app/build/outputs/apk/debug/app-debug.apk
```

---

## 常见错误及解决方案

| 错误信息                                            | 原因                   | 解决方案                                                      |
| ----------------------------------------------- | -------------------- | --------------------------------------------------------- |
| `Failed to fetch`                               | Android 阻止 HTTP 明文流量 | 添加 `usesCleartextTraffic` 和 `network_security_config.xml` |
| `Failed to fetch` (配置后仍报错)                      | WebView fetch 限制     | 使用 `CapacitorHttp` 原生 HTTP                                |
| `HTTP Error 400`                                | 请求格式错误               | 检查是否发送了空的 `conversation_id`                               |
| `agent chat app does not support blocking mode` | API 不支持 blocking     | 改用 `response_mode: 'streaming'`                           |
| Gradle 构建失败                                     | 插件版本不兼容              | 使用内置的 `CapacitorHttp`，不要用社区插件                             |

---

## 最终文件清单

| 文件                                                         | 操作  | 说明                              |
| ---------------------------------------------------------- | --- | ------------------------------- |
| `capacitor.config.ts`                                      | 修改  | 添加 server 和 android 配置          |
| `android/app/src/main/AndroidManifest.xml`                 | 修改  | 添加网络安全属性                        |
| `android/app/src/main/res/xml/network_security_config.xml` | 新建  | 网络安全配置文件                        |
| `services/chatService.ts`                                  | 修改  | 使用 CapacitorHttp + streaming 模式 |

---

## 注意事项

> [!WARNING]
> **生产环境安全建议**：
> 
> 1. 尽量使用 HTTPS 而非 HTTP
> 2. 在 `network_security_config.xml` 中只允许特定域名
> 3. 不要在生产环境中使用 `cleartextTrafficPermitted="true"` 全局配置

> [!NOTE]
> **流式显示限制**：
> CapacitorHttp 不支持真正的实时流式响应。在 Android 上，AI 回答会等待完成后一次性显示，而不是像浏览器那样逐字显示。如需实时效果，考虑使用 WebSocket 或 Polling 方案。
