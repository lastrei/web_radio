# Changelog

All notable changes to AirWave are documented in this file.

## [v1.0.0] - 2026-05-26

### Added

- Added 28 domestic China radio stations across news, traffic, finance, music, classical, arts, stories, and health categories.
- Added Discover page quick presets for China picks, commute traffic, markets, and story channels.
- Added country/region filtering alongside the existing category filters and search.
- Added a random play action that starts a station from the current filtered result set.
- Added persisted grid/list station browsing, shared by Discover and My Station pages.
- Added list-style station cards with country and category metadata.
- Added bilingual UI labels for the new filters, view mode controls, and favorite actions.

### Changed

- Cleaned up broken Chinese station descriptions in the default station catalog.
- Reclassified classical stations under a dedicated `classical` category.
- Expanded the built-in station catalog from 17 to 45 stations.
- Updated Android build notes to reflect the JDK 21 toolchain used for this release.

### Built

- Built web assets with `npm run build`.
- Synced Capacitor Android assets with `npx cap sync android`.
- Built `app-debug.apk` with `./gradlew assembleDebug`.
- Built `app-release-unsigned.apk` with `./gradlew assembleRelease`.

### Release Assets

- `AirWave-v1.0.0-debug.apk`
- `AirWave-v1.0.0-release-unsigned.apk`
