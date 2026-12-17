# Hosting Homebase

Homebase is the server that keeps a table in sync, and you can run your own on Cloudflare's free plan or on your own computer.

You do not need this to play. The apps connect to the built-in Homebase at live.crittervtt.com. Host your own when you want your tables on a server you control.

## Two ways to host

| | Cloudflare | Self-hosted |
|---|---|---|
| Where it runs | Cloudflare's free plan | Your computer or a rented server |
| What you need | Node.js and a free Cloudflare account | Node.js |
| Start it with | `setup-homebase.cmd` | `start-homebase.cmd` or `node server.mjs` |
| Reachable from | Anywhere, at a workers.dev address | Your network, or the internet if you open it up |
| Usage page | `/stats` | none |
| Music Link address | `/music` | `/music.html` |

Both speak the same protocol, so the apps work with either.

## Cloudflare

1. Install Node.js and make a free Cloudflare account.
2. In the `crittervtt-desktop/homebase-cloudflare` folder, run `setup-homebase.cmd`. It runs `node setup.mjs` and waits for a key press when it ends.
3. Follow the prompts. The script publishes the Worker and the app, and prints your address, which ends in workers.dev.
4. Open the address in a browser to check it. `/health` answers when the Worker is running.

To publish a later change, run `npm run deploy` in `homebase-cloudflare`. It rebuilds the app and publishes the live site. It does not build a new installer.

The free plan has hard limits, so Homebase uses one database object, sends only changes, and keeps cursors light. Open `/stats` on your address to see hourly usage.

## Self-hosted

1. Install Node.js.
2. In `crittervtt-desktop/homebase-server`, run `start-homebase.cmd`, or run `node server.mjs --port 8787 --data <folder>`.
3. Open `http://localhost:8787/`.

Options:

| Option | What it sets |
|---|---|
| `--port` | The port to listen on |
| `--data` | The folder for tables and saves |
| `--www` | The folder with the app to serve |
| `--autosave-minutes` | How often a changing table autosaves |
| `--trust-proxy` | Trust the address a reverse proxy passes along |

Each option also works as an environment variable named `HOMEBASE_<NAME>`, for example `HOMEBASE_PORT`.

The server serves files exactly as named, so the Music Link is at `/music.html`, not `/music`.

### Let players outside your network join

Players on your network join at your computer's address, for example `http://192.168.1.20:8787`. For players elsewhere you have three choices:

- Forward the port on your router to your computer.
- Use a private network tool such as Tailscale.
- Run the server on a rented server.

If the server sits behind a reverse proxy, start it with `--trust-proxy`.

## Point the app at your Homebase

- Desktop app: `Critter VTT menu > Homebase...`, then "Your own Homebase server", and enter the address. If you have not chosen yet, the Music Link asks you to choose where you play first.
- Android and iPhone: open your own address instead of live.crittervtt.com. For the home-screen version, add that address as described in [Android and iPhone](18-android-and-iphone.md).
- Installer: the Cloudflare setup script builds an installer that already points at your Homebase.

## Autosaves on the server

Homebase saves a table at most every 10 minutes while it changes, and when a session starts or ends. It keeps the 12 newest saves, one per day for a week, and the 20 newest named saves. See [Saves, rewind and backups](12-saves-rewind-backups.md).

## Music Link

The Music Link is the code-only remote for Critter Sounds. Open `<your address>/music` on Cloudflare or `<your address>/music.html` on a self-hosted server. See [Music](13-music.md).

## Security

A lobby code is the only key to a table, and the music remote key is not strong security. Do not share codes you want kept private. Homebase never logs or stores a D&D Beyond cookie. It uses it once to fetch a character and discards it.

## See also

- [Getting started](01-getting-started.md)
- [Saves, rewind and backups](12-saves-rewind-backups.md)
- [Desktop app](17-desktop-app.md)
- [Music](13-music.md)
