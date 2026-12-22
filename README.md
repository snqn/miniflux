<h1><samp>Sine qua non for <a href="https://github.com/miniflux/v2">Miniflux</a>.</samp></h1>

![Preview](.github/assets/preview.png)

Color shows state: blue is unread, gold is starred, pink is comments, red is an error or a confirmation.

Requirements: Chrome 111, Firefox 121, Safari 16.2 or later (tested with Miniflux 2.3.6). Palette: [snqn v1.0.0](https://github.com/snqn/snqn#palette), dark and light, from the system color mode.

### Usage

1. In Miniflux, open **Settings**.
2. Set **Theme** to `System - Sans Serif`.
3. Paste the contents of [style.css](style.css) into **Custom CSS**.
4. Optional: paste the contents of [script.js](script.js) into **Custom JavaScript**.
5. Select **Update**.

The entry list hides **Save** and **Share**. Both are on the entry page.

#### Script

The script adds to each entry list:

- the hostname of the site, before the feed name
- a sort selector for the entries on the page
- **Random**: opens a random unread entry and marks it as read
- **Show read** and **Hide read**: read entries are hidden by default, except in Starred and History

#### Fonts

If Noto Sans and Noto Sans Mono are not installed, the theme uses the system fonts. To load both from Google Fonts, put this line above the contents of `style.css`:

```css
@import url("https://fonts.googleapis.com/css2?family=Noto+Sans:ital,wght@0,400;0,500;0,700;1,400&family=Noto+Sans+Mono:wght@400;500;700&display=swap");
```

Then set **External font hosts** to `fonts.googleapis.com fonts.gstatic.com`.

#### Configuration

Edit the values under `Tunables` in `style.css`. The color roles, for example `--snqn-star`, are above them.

| Property              | Default                     | Effect                                                |
| :-------------------- | :-------------------------- | :---------------------------------------------------- |
| `--snqn-width`        | `960px`                     | Width of the content column                           |
| `--snqn-radius`       | `4px`                       | Corner radius of lists and controls                   |
| `--snqn-title-size`   | `15px`                      | Title size in a list                                  |
| `--snqn-title-weight` | `500`                       | Title weight in a list                                |
| `--snqn-meta-size`    | `12px`                      | Text size of the line below a title                   |
| `--snqn-measure`      | `680px`                     | Width of the article column                           |
| `--snqn-cell`         | `28px`                      | Height of an action button, a row is two buttons high |
| `--snqn-actions`      | `140px`                     | Width of the actions of an entry                      |
| `--snqn-actions-wide` | `260px`                     | Width of the actions of a feed or a category          |
| `--snqn-font`         | Noto Sans, system UI        | Article text                                          |
| `--snqn-mono`         | Noto Sans Mono, system mono | Interface, article headings and code                  |

### Thanks to

#### Contributors

- [74k1](https://github.com/74k1)

#### Inspirations

- [rootknight/Miniflux-Theme-Reeder](https://github.com/rootknight/Miniflux-Theme-Reeder)
- [rollecode/miniflux-theme-midnight](https://github.com/rollecode/miniflux-theme-midnight)
- [JanJastrow/yonta-fork](https://github.com/JanJastrow/yonta-fork)

<br/>

<p align="center">
  <img src="https://raw.githubusercontent.com/snqn/snqn/HEAD/.github/assets/snqn_spacer.png" width="75%" />
</p>

<p align="center"><samp>Copyright © 2026-present SNQN</samp></p>
