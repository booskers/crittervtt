# Music

Critter VTT plays live music for the whole table, streamed from the separate Critter Sounds app, and gives players their own volume and effects switches.

Critter VTT stores no music files. The GM runs Critter Sounds, connects it with a music code, and the sound streams to every player over WebRTC (stereo Opus). This page covers the VTT side only. The Critter Sounds manual covers playlists, pads, soundscapes and its own effects.

## Who sees what

| Role | Where | What they see |
|---|---|---|
| GM (owner) | `Music` button on the main bar, which opens the `Music` window | Music code, status, volume, effects switch |
| Players | Speaker popover on the main bar, section `Music` | Status, volume, effects switch, `Show what played in the chat` |

The `Music` button on the main bar shows the title that is playing, cut to 22 characters. Players do not get this button; they use the speaker popover.

The music needs a lobby and Homebase. In a solo game the window says "Open a lobby to play music for the table." In a plain browser without Homebase it says "Music for the table comes from the Critter Sounds app, which connects through Homebase." Play in the desktop app or through a Homebase server to use it. See [Hosting Homebase](19-hosting-homebase.md).

<!-- screenshot: the Music window with the blurred music code and the status line -->

## Connect Critter Sounds

1. Open the table as GM and click `Music` on the main bar.
2. In the section `Music code`, click the blurred code three times. The hint counts down ("Click N more times to show it").
3. Click `Copy` (title "Copy the music code") if you only want to paste it. A toast says "Music code copied."
4. Open Critter Sounds, paste the code and press Connect.
5. Play something in Critter Sounds. The status line in Critter VTT changes to "Live from" followed by the app name.

The code has the form `LOBBYCODE-xxxxx-xxxxx`: your lobby code, then a 10-character key. The key is what lets Critter Sounds stream to your table. Critter VTT plays a source only when its key matches.

- `Hide it again` blurs the code.
- `Make a new code` creates a new key and stops the old one from working. Use it if the code leaked.
- If the window says "This lobby's music code was made on another computer. Make a new one to see it here.", the key lives on the machine that created it. Click `Make a new code`.

## The status line

| Message | Meaning |
|---|---|
| Live from <app> | A music app is connected |
| Connecting... | The stream is being set up |
| Click anywhere on the page to hear it. | The browser blocks sound until you click once |
| Playing live for everyone | The music is playing |
| Paused / Stopped | The music app paused or stopped |
| Nothing playing | Connected, but no track |
| Its remote key doesn't match this lobby's. | The app has an old code; copy the code again |

The window also shows the credit line of the current track and, when effects are on, an "Effects:" list.

## Volume and effects (everyone)

- `Your volume` and the mute button (titles "Mute the music" and "Unmute the music"). The slider (aria-label "Your music volume") runs from 0 to 100. These settings stay on your device.
- `Hear the music's effects (just for you)`: turns the music effects on or off for you alone. The GM sets the effects in Critter Sounds. They run on each listener's computer, so each player decides whether to hear them.
- Players also get `Show what played in the chat`, which prints side notes for each track. When nothing plays, the section says "No music is playing right now."

The effects Critter Sounds can apply are Reverb, Convolution space, Echo, Old radio, Vinyl crackle, Tape warble, Muffled, Lo-fi, Tremolo, Even out loudness, Overdrive, Chorus, Flanger, Auto-pan and Stereo width. Convolution spaces include Great hall, Cathedral, Cave, Wooden room, Plate, Spring tank and your own impulse file.

## Music Link and the remote

Music Link is a small standalone page that connects with a code and plays the table's music on another device, such as a speaker computer, a phone or an OBS capture.

- On the desktop app, choose `Music Link` in the `Critter VTT menu`. It opens in its own window.
- In a browser, open `<Homebase address>/music` on Cloudflare, or `<Homebase address>/music.html` on a self-hosted server. See [Hosting Homebase](19-hosting-homebase.md).
- With only the lobby code, Music Link plays the table's music.
- With the full music code, it also controls the music: play, pause, skip, seek, track choice and table volume. The key is the part after the lobby code.
- The shortcut `music#CODE/KEY` fills both fields.

Remote commands work only while the GM or a co-owner has the table open, because their page carries them out. A wrong key is answered with "wrong key".

The key keeps casual remotes out. It is not strong security: anyone with the lobby code can already change lobby data.

## If the music does not play

- Click once anywhere on the page. Browsers block sound until you interact.
- Players behind very strict networks may not connect. Critter VTT uses public STUN servers and no TURN relay.
- Check that the status line says "Live from". If it says the key does not match, make a new code and paste it into Critter Sounds.
- Raise `Your volume`; it starts at 70 percent and a muted music button stays muted.

## See also

- [Getting started](01-getting-started.md)
- [Hosting Homebase](19-hosting-homebase.md)
- [Desktop app](17-desktop-app.md)
- [Troubleshooting](21-troubleshooting.md)
