# Quiet Field · 静野

**Find your quiet.** A free, offline ambient sound mixer for Windows, with 77 built-in sounds and mixes you can make your own.

**English** · [简体中文](README.zh-CN.md)

[**Install from Microsoft Store**](https://apps.microsoft.com/detail/9mzgkm5z86t2?cid=quietfield-github-en) · [Download ZIP from GitHub](https://github.com/Gary06868/QuietField/releases/download/v2.0.2/QuietField-2.0.2-Windows-x64-public.zip) · [Listen & explore](https://gary06868.github.io/QuietField/) · [Sound library](docs/audio-library.en.md) · [Feedback](https://github.com/Gary06868/QuietField/issues/new/choose)

[![Windows build](https://github.com/Gary06868/QuietField/actions/workflows/build.yml/badge.svg)](https://github.com/Gary06868/QuietField/actions/workflows/build.yml)
[![Code: MIT](https://img.shields.io/badge/code-MIT-blue)](LICENSE)
[![Latest release](https://img.shields.io/github/v/release/Gary06868/QuietField)](https://github.com/Gary06868/QuietField/releases/latest)

![Quiet Field for Windows](docs/images/release-hero-en.png)

## A little quiet, on your terms

- **77 sounds, ready offline.** Rain, ocean waves, forests, cat purring, wind chimes, trains and more, plus white, pink and brown noise. All recordings come in the download.
- **Your own soundscape.** Layer up to 8 sounds, adjust each level, favorite your picks and save named mixes locally.
- **Natural transitions.** Edge-silence trimming, crossfading and continuous audio-buffer looping reduce abrupt restarts. Distinct events can still sound repetitive.
- **Balanced levels.** Automatic baseline loudness adjustment, individual controls up to 300%, and output peak protection.
- **Bring your own audio.** Import supported MP3, WAV, OGG and FLAC files: up to 40 MB, 5 minutes and 2 channels per file. Files stay on your computer.
- **Mini player and tray controls.** Play/pause, master volume, presets and saved mixes in a small optional always-on-top window. Keep listening from the tray.
- **One Settings dialog.** Language, light mode, backgrounds, close-to-tray behavior and credits are together. Closing keeps audio playing from the tray by default; choose Quit in Settings if you prefer.
- **8 backgrounds.** Alpine, forest, moonlit coast, three solid colors, aurora and starlight. Motion is optional and pauses when hidden.
- **Updates without interruptions.** New versions appear in Messages with a red dot. Reading clears it permanently for that version; update when you choose, without pop-up reminders. Windows x64 public builds can download, verify and restart into a new version.
- **A softer finish.** A sleep timer fades out during its final 15 seconds.
- **English & 简体中文.** Follows your system language on first launch; switch any time without interrupting playback. Search in either language.
- **No accounts, ads or telemetry.** No subscription. No cloud upload. Free and open source.

The library includes 52 original PCM WAV recordings from BigSoundBank, including 30 at 24-bit / 48 kHz. [Browse all 77 sounds and recording notes](docs/audio-library.en.md).

![Unified settings](docs/images/settings.png)

![Background picker](docs/images/background-picker.png)

![Mini player](docs/images/mini-player.png)

![Compact window with an on-demand mixer](docs/images/compact-window.png)

## New in 2.0.2

Three evolving soundscapes bring rain, wind, birdsong and waves in and out over time. Longer recordings and improved playback scheduling help transitions stay smooth. Imported audio can use any of 17 icons, and the welcome panel now leaves more room for sound categories and saved mixes.

![Forest Thunderstorm soundscape](docs/images/soundscapes-en.png)

## Download & start listening

[Install from Microsoft Store](https://apps.microsoft.com/detail/9mzgkm5z86t2?cid=quietfield-github-en). The Store handles installation and updates. The two editions store settings and imported audio separately.

**GitHub ZIP edition.**

1. Download **[QuietField-2.0.2-Windows-x64-public.zip](https://github.com/Gary06868/QuietField/releases/download/v2.0.2/QuietField-2.0.2-Windows-x64-public.zip)** (about 1.49 GB).
2. Extract the **whole ZIP** into a folder.
3. Open `QuietField-win32-x64/静野.exe` (静野 is the app’s Chinese name).

Keep the extracted folder in a permanent location. To create a desktop shortcut, open Settings → General. If you move the folder, recreate the shortcut and pin the app again.

The GitHub ZIP needs no Node.js, Python, installer or app account. Keep the executable with its accompanying files. Checksums are on the [release page](https://github.com/Gary06868/QuietField/releases/tag/v2.0.2). Source archives omit the full sound library; the documented processed Coastal surf asset and four new public HQ MP3 recordings are included. Developers fetch the remaining recordings using the source manifest.

**Platform:** Windows x64. macOS, Linux and Windows ARM64 builds are not available yet. The GitHub ZIP is unsigned, so Windows may show a reputation warning. Use this repository’s official releases. Local desktop tests and Windows CI are not a substitute for testing on every PC.

**GitHub ZIP updates:** version 1.6.1 introduces in-app updates under **Messages** for Windows x64 portable builds in a writable folder. It verifies the official release archive, restarts when ready, and keeps a previous-version backup; failed startup rolls back. Published 1.5.0 users first need to extract a newer release into a new folder. Public-edition preferences and imports live separately under `%APPDATA%/QuietField-Public`. Keep that data folder to retain them. Language switching preserves existing sound IDs and user-written mix names.

## Questions

**Why is the download large?** The app bundles 74 recordings so the app works offline. Many are original, uncompressed WAV files. The other 3 sounds are generated noise.

**Can I use it offline?** Yes. Fonts, artwork and audio are bundled, and the playback interface blocks external HTTP/HTTPS requests. From 1.6.1, the public edition can check this repository’s GitHub Releases at most once a day in the background; disable this in Messages to stop automatic checks. A manual check or update connects to GitHub. No audio, mixes or usage history are uploaded. Optional website previews need a connection and use GitHub Pages hosting; there is no added analytics script.

**Where are my mixes?** Favorites and mixes are in local preferences; imports are in a local database. To move to another PC, close the app and back up the entire data folder. Settings → Backup can export and merge favorites and saved mixes as validated local JSON. Imported audio bytes are not included: keep the entire data folder when migrating those files. There is no cloud sync.

**What about displays and performance?** The window adapts to the system’s scaled work area; the layout responds to its width. Settings → General includes a reduced-effects mode. Cached and playing PCM has an admission budget, not a cap on total process memory. Real mixed-DPI hot-plugging, Bluetooth switching and overnight playback still need wider field testing.

**Does a download count mean a user?** No. GitHub counts release-asset downloads, including repeats. We do not track active users in the app.

## Build from source

Requires Node.js 22.12 or newer and npm. Installing dependencies and the first audio download require a connection.

```sh
npm ci
npm run fetch:audio
npm test
npm run build
npm start
npm run package
```

Packages go to `releases/2.0.2-public/`. Downloads and builds verify the per-file SHA-256 manifest; changed upstream files stop the build for review. BigSoundBank downloads follow its official form and anonymous waiting period.

Desktop checks require a desktop session and use isolated test data:

```sh
npm run verify:desktop
npm run verify:window
npm run verify:companion
node scripts/verify-motion.mjs
node scripts/verify-responsive.mjs
node scripts/verify-updates.mjs
node scripts/verify-i18n.mjs
node scripts/verify-release.mjs
node scripts/verify-devices.mjs
node scripts/audit-audio.mjs
```

## Help shape the next version

[Report a bug or suggest a sound](https://github.com/Gary06868/QuietField/issues/new/choose), improve a translation, or share a recording with a clear redistribution license. English and Chinese feedback are welcome. See [CONTRIBUTING](CONTRIBUTING.md). If it helps you, sharing it with someone who might use it is welcome.

## License & credits

Code: [MIT](LICENSE). **Audio has its own per-recording license**, not the code license. Authors, sources, upstream edits, licenses and hashes are in [THIRD_PARTY_NOTICES](THIRD_PARTY_NOTICES.md) and `src/catalog.public.json`. The public library uses documented CC0, Public Domain and CC BY recordings.

Thanks to the recordists, BigSoundBank, Freesound, SoundBible and Blanket’s audio collection. Icons are from Lucide; bundled Chinese fonts are Noto Sans SC and Noto Serif SC. The app icon and mountain background were made with an image-generation tool. Full licenses ship with the app.
