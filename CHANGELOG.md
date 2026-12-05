# Changelog

All notable changes to `@trebired/configs` will be documented here.

This project follows semantic versioning once published.

## 0.14.0

- The frontend `preset_01` targets `@trebired/frontend` 33.0.0, which removed container roles, and the package requires it as a peer. Its containers claim no roles: `card` is renamed `card-01`, and `card-01`, `card-02` and `card-03` style only what the application passes them by name. `card-02` styles the generic `data-tbf-selected="true"` state, which was `data-tbf-card-selected`, and dims an entry marked `data-tbf-excluded="true"`, which `@trebired/frontend` no longer does itself.
- The frontend `preset_01` sets `primitives.badge` for the `@trebired/frontend` badge: an ink bubble with page-coloured text and ring, 16px high, set 6px past the corner of a button.
- The frontend `preset_01` no longer sets `feedback.flash.slots.title` and `slots.description`, which `@trebired/frontend` removed. A flash description is plain muted text now.
- The frontend `preset_01` sets `feedback.flash.slots.icon.growth` and `maxSize`, so a flash icon grows with the text beside it, from 18px up to 28px.
- The frontend `preset_01` sets `data.graph.sparkline`, green like the contribution heatmap, for the `@trebired/frontend` sparkline.

## 0.13.1

- The frontend `preset_01` targets `@trebired/frontend` 32.2.0, which adds the colour picker.

## 0.13.0

- Added the startup `preset_01`, `@trebired/configs/startup/preset_01`, with the texts that `@trebired/startup` 0.9.0 no longer carries itself. Its `logs` write `Welcome to {product.name} {product.version}` and `Server is ready on port {port}. Startup took {duration}.` on `ready`. Its `starting` response answers `{product.name} {product.version} is starting on port {port}.` followed by `It will be ready in a few seconds. Try again shortly.` from `starting` until `ready` or `failed`. It needs `@trebired/startup` 0.9.0.
- The frontend `preset_01` targets `@trebired/frontend` 32.1.0.

## 0.12.0

- The frontend `preset_01` draws every card itself. It declares three containers that claim the roles `@trebired/frontend` 32 renders: `card` (role `card`) with the `muted`, `inverse` and `accent` variants, `card-02` (role `card-row`) for card rows with their hover, selected and pressable states, and `card-03` (role `log-line`) for log lines. It needs `@trebired/frontend` 32.0.0, which no longer styles a card, a card row or a log line on its own.
- Renamed the `line-card` container to `card-03`. Markup that used `tbfm-line-card` uses `tbfm-card-03`, with the same parts.
- Removed the `line-list` container. A list of rows uses `tbf-column tbf-divided` from `@trebired/frontend` 32, which draws the line between rows instead of on them.
- Removed the card `root`, `row`, `states` and `tones` tokens and the log line hover token from the preset; the containers carry those values now. The card section padding is `14px 14px 12px 14px`, the value it inherited from the card before.

## 0.11.3

- The frontend `preset_01` pads the product shell's sidebar controls card (minimize, theme, language, about) with `gap-xs2`, so the buttons sit close to its edge. It needs `@trebired/frontend` 31.0.8, which added the token; on 31.0.7 or older the card keeps its old padding.

## 0.11.2

- Added the `line-list` container to the frontend `preset_01`: a column of `line-card` rows with no gap and a hairline between visible rows, never above the first or below the last. Rows can be direct children or sit one level down in a wrapper such as a search item.

## 0.11.1

- `line-card` has square corners. Rows sit flush in a list, so a radius made dividers between them bend at the ends and kept the hover fill from lining up with them.

## 0.11.0

- Added the `line-card` container to the frontend `preset_01`: a padded row card that takes the log line's hover background, with `lead`, `main`, `text`, `fixed`, `end` and `trail` parts. `text` is one line cut with an ellipsis; on phones `lead` and `trail` share the first line and the rest moves to the second.
- The log line hover and `line-card` hover read one shared colour.

## 0.10.0

- Breaking: the frontend `preset_01` targets `@trebired/frontend` 31.0.0 and the peer range is `^31.0.0`.

## 0.9.1

- The frontend `preset_01` text link has one underline. It drew tbf's hover underline under the dotted text decoration, so a hovered link showed two lines. The dotted decoration is now its only underline, solid colour on hover.

## 0.9.0

- Breaking: the frontend `preset_01` targets `@trebired/frontend` 30.2.0 and the peer range is `^30.2.0`.

## 0.8.0

- Breaking: the frontend `preset_01` targets `@trebired/frontend` 30.1.0 and the peer range is `^30.1.0`.
- The frontend `preset_01` paints a hovered log line gray 800, the colour of a hovered dropdown option. The faint gray 700 at 28% barely showed on the dark log canvas.

## 0.7.0

- Breaking: the frontend `preset_01` targets `@trebired/frontend` 30.0.0 and the peer range is `^30.0.0`.
- The frontend `preset_01` sets the `ink` tone to gray 0, white on the dark theme and near black on the light one.
- The frontend `preset_01` focus colour is gray 400 instead of blue 500. Nothing else in the preset's interface is blue, so focus rings, checked boxes and drop zones no longer stand out in a colour the theme does not use.
- The frontend `preset_01` is the one definition of buttons for its apps. `primary`, the default in `@trebired/frontend` 30.0.0, is the standard button: gray 900 with a `border-surface-2` hairline. `secondary` is the quiet one: transparent with a `border-surface-1` hairline. The `red`, `yellow` and `green` tones colour the side borders of either, and icon buttons are square in sizes `xs2` to `lg`. The `danger` and `ghost` variants are gone; a destructive action is a button with the `red` tone.
- The frontend `preset_01` draws a ticked choice row's border in `border-surface-2`, the hairline tone buttons use, instead of `currentColor`. A ticked row no longer gets a full-contrast white or black outline.

## 0.6.0

- Breaking: every preset has a name under its tool. The Code Discipline baseline moved to `.trebired/code-discipline/preset_01/config.ts`, named `@trebired/configs/code-discipline/preset_01`, and the frontend preset to `.trebired/frontend/preset_01/config.ts`, named `@trebired/configs/frontend/preset_01`. The bare `@trebired/configs` and the package's root export are gone; tools resolve the names through `@trebired/utils`.
- Retargeted the Code Discipline preset at `@trebired/code-discipline` 8.0, the first line that reads named presets. 8.0.1 is its first published release.
- Set the touch-target floor in the frontend `preset_01` to the dense 1.5rem, so text inputs, dropdowns and buttons keep the preset's control heights.
- Retargeted the frontend `preset_01` at `@trebired/frontend` 29.11.0 and raised the peer range to `^29.11.0`.

## 0.5.0

- Added the `@trebired/frontend` preset at `.trebired/frontend/config.ts`. An application loads it with `presets: { use: ["@trebired/configs"] }`, the same shape as the Code Discipline preset. It sets fonts, icon packs, palette, semantic tokens, theme, runtime options, systems and every component token, motion included.
- Added `@trebired/frontend` `^29.10.0` as an optional peer dependency.

## 0.4.0

- Retargeted the preset at `@trebired/code-discipline` 7.2.0. It named 7.1.2, so every project loading this preset failed its gate once code-discipline reached 7.2.

## 0.3.1

### Changed

- Tracks `@trebired/code-discipline` 7.1.2. Only the preset's declared `forVersion` moved; no rule
  configuration changed. 7.1.2 is the release that aligns code-discipline's `@trebired/utils`
  dependency onto `^0.8.0` with the rest of the `@trebired` packages.

## 0.3.0

### Changed

- Targets `@trebired/code-discipline` 7.1.0. That release stops force-excluding `.trebired/code-discipline` from every rule, narrows the generated-artifacts gitignore entry so `tsconfig.paths.json` stays tracked, and adds an imports check that fails when a directory is aliased but not covered by the root tsconfig's `include`. Projects using this preset must upgrade `@trebired/code-discipline` to 7.1.0 at the same time, and any project whose `tsconfig.json#include` omits a scan root it aliases into will need that root added.

## 0.2.2

- Removed dead `config.creator` from `package.json`.

## 0.2.0

- Added the shared Trebired Code Discipline config package.
