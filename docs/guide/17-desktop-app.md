# Desktop app

The Windows desktop app runs the same Critter VTT as the website, keeps your campaigns in a folder on your computer, and updates itself.

## Install

1. Download the installer, `Critter-Setup.exe`, from the [Releases page](https://github.com/booskers/crittervtt/releases) on GitHub or from the website.
2. Run it. `Critter Setup` installs for your user without administrator rights and puts an uninstaller in the app's folder.
3. The installer is not code-signed yet. If Windows SmartScreen warns you the first time, choose `More info` and then `Run anyway`.

For scripted installs, `/S` installs silently, `/D=<folder>` sets the folder and `--no-desktop` skips the desktop shortcut. `Critter Setup` follows your light or dark mode, Windows high-contrast colours, text size and animation settings, and works with screen readers.

If you hosted your own Cloudflare Homebase with the setup script, the installer it builds connects to your Homebase by default. See [Hosting Homebase](19-hosting-homebase.md).

## The window

The app has no standard Windows frame. Each window has Critter's own title bar, which takes the colours of your theme. The arrow next to the logo opens the `Critter VTT menu` with these items:

| Item | What it does |
|---|---|
| `New window` (Ctrl+N) | Opens another table window |
| `Second seat on this computer` | A separate player on the same computer, for testing or hot-seat play |
| `Music Link` | Opens the music remote in its own window. See [Music](13-music.md) |
| `Homebase...` | Switch to another Homebase server |
| `View` | Reload (Ctrl+R), Full screen (F11), Actual size (Ctrl+0), Zoom in (Ctrl+=), Zoom out (Ctrl+-), Developer tools (Ctrl+Shift+I) |
| `Cloudflare dashboard` | Opens your Cloudflare account in the browser |
| `Quit Critter VTT` | Closes the app |

External links open in your default browser.

<!-- screenshot: the desktop title bar with the Critter VTT menu open -->

## Homebase address

The app connects to the built-in Homebase at live.crittervtt.com unless you change it. Choose `Homebase...` in the menu and pick "Your own Homebase server" to enter your own address, for example `http://192.168.1.20:8787`. See [Hosting Homebase](19-hosting-homebase.md).

## Saves folder

The first time you start as GM, the app asks where to keep your saves. It suggests `Documents > Critter Saves` and remembers your choice. You can pick any folder. See [Saves, rewind and backups](12-saves-rewind-backups.md) for what is saved and how to rewind.

## Updates

The app checks the latest GitHub release when it starts. You can also run `Check for updates` from the settings gear, the `Critter VTT menu`, Help or the title bar menu.

1. A pop-up lists up to five changes from the release notes.
2. Choose `Update now`, `Later` or `Skip this version`.
3. The pop-up shows the download and then the install. The app restarts and says "Update successful".

Updates download only the parts that changed, usually a megabyte or two. The settings gear has an `Updates` section with a switch to turn the start-up check off ("Check for updates when starting").

## Works offline

The app keeps the page, fonts and its 3D libraries on your computer after the first start. Tables still need Homebase to reach other players. Camp lights use an extra script that is cached only if it was loaded once while you were online.

## Moving from the old address

The site used to live at critter.poly-chrome.cc. If you open it in a browser, Critter VTT offers to move your browser data to live.crittervtt.com and then sends the browser to the new address.

## See also

- [Getting started](01-getting-started.md)
- [Saves, rewind and backups](12-saves-rewind-backups.md)
- [Music](13-music.md)
- [Hosting Homebase](19-hosting-homebase.md)
- [Troubleshooting](21-troubleshooting.md)
