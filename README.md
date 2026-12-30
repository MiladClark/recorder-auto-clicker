<p align="center">
  <a href="README.fa.md" lang="fa" dir="rtl">راهنمای فارسی</a> · <strong>English</strong>
</p>

<h1 align="center">
  <img src="public/brand/framecue-icon.svg" width="68" alt=""><br>
  FrameCue
</h1>

<p align="center">
  Record your screen or voice, annotate screenshots and repeat mouse or keyboard actions on Windows.
</p>

<p align="center">
  <strong><a href="https://github.com/MiladClark/recorder-auto-clicker/releases/latest">Download for Windows x64</a></strong>
  · <a href="#recording">Recording</a>
  · <a href="#auto-clicker">Auto-clicker</a>
  · <a href="#shortcuts">Shortcuts</a>
  · <a href="#development">Development</a>
</p>

<p align="center">
  <img src="docs/images/recorder.png" width="740" alt="FrameCue recording a landscape at 30 fps with system audio enabled and the microphone off">
</p>

## Quick start

1. On **Windows 10 or 11 (x64)**, make sure the [Microsoft Edge WebView2 Runtime](https://developer.microsoft.com/en-us/microsoft-edge/webview2/) is installed.
2. Open [Releases](https://github.com/MiladClark/recorder-auto-clicker/releases/latest). Run the file ending in `windows-x64.exe` directly, or extract the file ending in `windows-x64.zip` and open `FrameCue.exe`. The source code archives require a build.
3. For a first recording, select **Screen → Choose capture source**, pick your display, then press **Record** on the floating toolbar. Press **Stop and save** and open **Library** to play the result.

FrameCue runs offline. Choose **Light**, **Dark** or **Colorful** in the title bar. The floating controls use the same theme.

<details>
<summary>Verify a download with PowerShell</summary>

Download `SHA256SUMS.txt` from the same release. In the download folder, run the following command with your file's exact name. Compare the result with the matching line in the checksum file.

```powershell
Get-FileHash .\FrameCue-0.6.2-windows-x64.zip -Algorithm SHA256
```

</details>

## Recording

| What you want | Choose | Next step |
| --- | --- | --- |
| Everything on one display | **Screen** | Select that monitor in the Windows picker. |
| One application | **Window** | Select the specific window you want to share. |
| Part of a display | **Area** | Choose the display, then drag a rectangle over the region to record. |
| Audio only | **Voice Recorder** | Choose a microphone and press **Record voice**. |

Set **System audio** before choosing a source. Enable **Share audio** in the Windows picker when offered. To narrate, switch on **Mic** and use **Recording settings** to select the microphone and balance the two volume levels. Choose 30 or 60 fps and a target bitrate of 4, 8 or 16 Mbps.

The main window minimizes after source selection by default. Drag the toolbar grip to dock it at the top, left or right edge. **Pause** excludes the break from the recording. **Stop & save** finishes the file. You can switch tabs while recording.

<p align="center">
  <img src="docs/images/voice.png" width="47%" alt="Voice Recorder displaying a live microphone waveform">
  <img src="docs/images/screenshot.png" width="47%" alt="Screenshot editor with a crop selection around the sunset">
  <br>
  <sub>Voice Recorder in Dark · Screenshot editor in Colorful</sub>
</p>

## Screenshots

Select a display in **Screenshot**. **Capture screen** takes a full-resolution image of that monitor. **Capture area** freezes the display while you drag a selection. Press <kbd>Enter</kbd> to confirm, or <kbd>Esc</kbd> or right-click to cancel.

**Before capturing sensitive information**, uncheck **Copy** and **Save**. Both are enabled by default and export the original image before you edit it. Use **Redact** to cover private details, then copy or save the edited PNG from the toolbar.

Use the pen, arrow or rectangle to highlight details. Drag with **Crop** and choose **Apply crop** to trim the image. **Undo** steps back through edits. **Clear** empties the editor and leaves saved files on disk.

## Auto-clicker

Each action has an **output** (what FrameCue presses) and an optional **shortcut** (what you press to start or stop it). Up to 64 actions can be saved. Several can run together.

### Try a repeating left click

1. Open **Auto-clicker → Add action**. Keep **Left click** and **Click repeatedly**.
2. Set **Wait between clicks** to `50 ms`. Expand **More options** and set **Hold each click** to `10 ms`.
3. Check the start/stop key and select **Save action**. Move the pointer over the target and press <kbd>F6</kbd> if assigned. Press it again to stop.

**The wait begins on release.** With these defaults, a click takes 10 ms down plus 50 ms up. That's a 60 ms cycle, or about **16.7 clicks per second**. Fractional milliseconds are accepted. Windows scheduling and the receiving app affect actual timing. The preview sends no input.

<p align="center">
  <img src="docs/images/clicker.png" width="680" alt="New action in Light showing a 10 ms left press, 50 ms wait and F6 shortcut">
</p>

The screenshots show the browser preview of `main` with sample media. Desktop controls and save paths differ. In [v0.6.2](https://github.com/MiladClark/recorder-auto-clicker/releases/tag/v0.6.2), use **Add item → Choose button**, press the desired button, set **Speed** and select **Save item**. Separate press duration was added after that release.

| Mode on `main` | In v0.6.2 | What it does |
| --- | --- | --- |
| Click repeatedly | Repeat clicks | Press, release, wait and repeat. |
| Hold and release | Hold & repeat | Hold for a set time, release, then pause before repeating. |
| Click with breaks | Click in bursts | Repeat clicks for a set time, then rest between bursts. |
| Hold down | Keep held | Keep the input pressed until you stop the action. |

- **Where clicks land.** Clicks follow the pointer. Starting a mouse action from its row gives you two seconds to move. A shortcut starts it immediately.
- **Custom bindings.** Select the output field and press a mouse button, key, modifier or key combination. Give each shortcut a distinct key or button that no action outputs. Conflicting holds cannot run together.
- **Clearing a binding.** Clear the shortcut to use the row's **Start** button. Clear the output to disable that action. Stop running actions before editing.

## Shortcuts

| Shortcut | Desktop action |
| --- | --- |
| <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>F12</kbd> | Stop all auto-clickers, release held inputs, stop any active **screen recording** and restore the window. |
| <kbd>F6</kbd> | Toggle the action assigned to this key. Suggested for a new action if available. |
| <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>R</kbd> | Open Recorder. |
| <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd> | Open Screenshot. |

To **keep recording** while stopping automation, use **Stop all** in Auto-clicker. Minimize sends FrameCue to the system tray. Left-click its icon to restore the window or right-click for **Show floating controls**, recording commands and **Stop all auto-clickers**.

## Library and files

| Capture | Default Windows folder | Format |
| --- | --- | --- |
| Screen video | `Videos\OmniPulse` | WebM or MP4 |
| Voice | `Music\OmniPulse` | WebM or M4A |
| Screenshot | `Pictures\OmniPulse` | PNG |

FrameCue keeps the original `OmniPulse` folders for compatibility. Video and voice recordings stream to disk using an available WebView2 encoder. Choose **Change** to save recordings elsewhere. Auto-clicker actions are stored in `%APPDATA%\com.omnipulse.studio\clicker-items.json`.

In **Library**, search by name, filter by type or date, and sort by date, size or name. The trash button offers two choices.

- **Hide from library** keeps the file. Use **Filters → Restore hidden** to show hidden captures again.
- **Delete from device** permanently removes the selected file after confirmation.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| The border appears on the wrong monitor | Match **Display frame** to the Windows picker. Two displays can share the same resolution. |
| System sound is missing | Disconnect and reselect the source with **System audio** on. Audio sharing depends on the source and WebView2. |
| The microphone is silent | Check Windows microphone access, select the right device, then look for movement in **Wave** or **Bars**. |
| Clicks are ignored | Try a 10–30 ms press on `main`. Windows may block input to elevated apps, and some programs reject simulated input. |
| Start works only in the desktop app | The browser preview lets you configure actions. Windows input, global shortcuts, the tray and native capture overlays require the desktop build. |

## Development

FrameCue uses **Tauri 2**, **Rust**, **React 19**, **TypeScript** and **Vite**. On Windows, install Node.js 22.13+ or 24 LTS, pnpm, stable Rust (MSVC), Visual Studio C++ Build Tools with the Windows SDK, and WebView2.

```powershell
git clone https://github.com/MiladClark/recorder-auto-clicker.git
cd recorder-auto-clicker
pnpm install --frozen-lockfile
pnpm dev:app
```

For a browser preview, run `pnpm dev` at [localhost:1420](http://localhost:1420). Stop that server before `pnpm dev:app`, which starts Vite on the same port.

| Command | Purpose |
| --- | --- |
| `pnpm check` | TypeScript, ESLint, PowerShell syntax, Rust formatting, Clippy and Rust tests. |
| `pnpm test:native` | Run Rust tests alone. |
| `pnpm test:ui` · `pnpm test:clicker` · `pnpm test:voice` | Run browser suites with Vite running. Set `TEST_URL` to the Vite URL and `CHROME_PATH` to the browser executable if needed. |
| `pnpm test:desktop` · `pnpm test:clicker:timing` | Run Windows integration and timing tests. These use real input and require a development app with WebView2 debugging enabled at `localhost:9224`. |
| `pnpm build` | Build the frontend in `dist/`. |
| `pnpm build:app` | Build the Windows executable, back up the previous launcher under `release/previous/` and update `FrameCue.exe`. |
| `pnpm package:release` | After building, write the x64 EXE, portable ZIP and `SHA256SUMS.txt` to `release/`. |

**Third-party notices** · [Inter (OFL)](https://github.com/MiladClark/recorder-auto-clicker/blob/main/public/fonts/OFL.txt) · [Audio visualizer adapted from Sina UI (MIT)](https://github.com/MiladClark/recorder-auto-clicker/blob/main/licenses/sinaui-MIT.txt)
