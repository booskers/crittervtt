# Look and accessibility

This page covers the two personal settings dialogs, `Look` and `Accessibility`, plus the onboarding help in the Critter VTT menu.

Both dialogs are yours alone. They are stored on this device and nobody else at the table sees them.

## Open them

Open the `Critter VTT menu` (click the logo, or press Esc when nothing else is open) and choose `Look` or `Accessibility`. Both are also under `Settings` (gear) in the You section.

## Look

The dialog `Look` says "Your own choices, on this computer. Everyone at the table keeps theirs." Everything saves as you change it.

![The Look dialog with colour swatches, the tint slider and the fonts](img/16-look.webp)

| Option | Choices | Default |
|---|---|---|
| `Highlight colour` | 10 swatches (including Critter VTT's own orange, `#ff5c00`), `My colour` (your player colour, as on your dice and cursor) and "Any colour" for a picker | `My colour` |
| `Second colour` | 8 swatches plus a picker | teal `#3cc4c4` |
| `Light or dark` | `Dark` or `Light` | `Dark` |
| `Surface tint` | 0 to 14: "How much the highlight colours the panels and the board." | 4 |
| `Picture colour` | `Off`, `Soft` or `Full`: "How far a sheet's portrait spills its colours into its window." | `Full` |
| `Fonts` | a font set (below) | `Easy reading` |

Two buttons close the dialog. `Back to Critter VTT's look` clears all your choices. `Done` closes it.

### Font sets

| Set | Fonts |
|---|---|
| `Easy reading` | Atkinson Hyperlegible Next |
| `Zalando` | Zalando Sans Expanded and Zalando Sans |
| `Critter classic` | Grenze and Alegreya Sans |
| `Storybook` | Fraunces and Nunito |
| `Arcane` | Cinzel and Alegreya Sans |
| `Inkwell` | Young Serif and Figtree |
| `Pulp` | Texturina and Rubik |
| `Neon` | Unbounded and Onest |
| `Jolly Roger` | Pirata One and Outfit |
| `Studio` | Syne and Bricolage Grotesque |
| `Dyslexia-friendly` | OpenDyslexic (Lexend if it cannot load) |
| `Game system fonts` | each game system's own type, so the font changes with the table's system |

Font sets load from Google Fonts, so they need an internet connection. If the OpenDyslexic files fail to load, Lexend is used instead.

## Accessibility

The dialog `Accessibility` says "These settings are for you only, on this device."

| Option | What it does |
|---|---|
| `Motion` | `Like my computer` follows your system setting. `Less motion` keeps dice from tumbling and cuts slides, fades and screen effects. `Full motion` always animates. |
| `Hide screen effects on my screen` | Rain, fire, haze, glitch and blur stay off for you. The GM and others still see them. |
| `Stronger contrast` | Darker hints and labels, outlines, thicker focus rings. |
| `A font for dyslexia` | Switches the Look font to `Dyslexia-friendly`. Turning it off returns to your earlier font set, or `Easy reading` if you had none. |
| `Chat pop-ups` | `Normal`, `Longer` (twice as long) or `Until clicked`. |
| `Read out new messages and rolls` | Lets a screen reader announce new log entries. On by default. |

Below the options the dialog holds help text on the keyboard, phones, screen readers, seeing and hearing, and running an accessible table. `Keys and Help` opens the key list and `Close` closes the dialog.

### Without a mouse

- Press Tab to reach two skip links: `Skip to the dice and chat` and `Skip to the tokens on the board`.
- After the board, Tab reaches a list of the board's tokens, one button each. Each is read out like "<name>, column C, row R", with "hidden from players" and elevation where they apply, and ", not yours to move" where it applies.
- Arrow keys move the focused token one square. Walls and tokens stop it. A move may cover up to 1.6 squares of path, so a diagonal around a corner can fail with "<name> can't go there: something is in the way."
- Enter or Space opens its sheet ("This token has no sheet." if it has none). Esc leaves the list.
- Icon-only buttons use their tooltip as their accessible name.

The list shows tokens you can touch or that are not under fog. The GM sees all.

### Phones and tablets

Both dialogs work the same on a phone. Pinch, drag and long-press are described in [Android and iPhone](18-android-and-iphone.md) and [Map and tokens](03-map-and-tokens.md). The phone layout starts at 760 px wide. A touch screen without a mouse that is wider than that gets bigger controls but the full layout.

## Help and the walkthrough

`Critter VTT menu > Help` lists the keys and gestures (see [Keyboard shortcuts](20-keyboard-shortcuts.md)). It has the buttons `Walkthrough for players` and `Walkthrough for GMs`, `Check for updates` (in the apps), a GitHub link and `Close`.

The Help text says "Hold the mouse still" to ping, which leaves out the hold time. The real gesture is to press and hold the left button for 0.6 seconds on the board with the select or hand tool, without moving.

### First start

On first start, `Welcome to Critter VTT` asks "How will you mostly play?" with `I run games`, `I play` or `Skip for now`. A GM then picks where saves go: `Documents › CritterVTT › Saves`, `Choose a folder…` or `Keep them in this browser`. Then `A quick walkthrough?` offers `Show me around`, `The GM tour instead` or `Not now`.

### The tours

- The player tour takes about 3 minutes and the GM tour about 6.
- Sections: Welcome, The table, Your character, Around the screen, Running the table (GM tour) and Done.
- Some steps are hands-on `Try it` steps that move on when you do the thing.
- Buttons: `Back`, `Next`, `Skip this one`, `Finish` and `End the tour`. Esc ends the tour and the arrow keys change page.
- Phones and tablets get their own wording. The Android app is join-only, so it has the player tour.

Run either tour again from `Critter VTT menu > Walkthrough` or from Help.

## See also

- [Getting started](01-getting-started.md)
- [Map and tokens](03-map-and-tokens.md)
- [Android and iPhone](18-android-and-iphone.md)
- [Keyboard shortcuts](20-keyboard-shortcuts.md)
- [Troubleshooting](21-troubleshooting.md)
