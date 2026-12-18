# CCTeam Website

**Astro** static showcase website for the **CCTeam** mobile application.

![Version](https://img.shields.io/badge/Version-1.0.0-2AAB92.svg)
![Static Badge](https://img.shields.io/badge/Last_update-17_December_2026-blue)

![Version](https://img.shields.io/badge/Astro-7.5.2-BC52EE.svg)
![Version](https://img.shields.io/badge/Tailwind_CSS-4.3.5-38BDF8.svg)
![Version](https://img.shields.io/badge/Node.js-22-5FA04E.svg)

---

# Table of Contents

* [About](#about)
* [Installation](#installation)
* [Usage](#usage)
* [Project structure](#project-structure)
* [Deployment](#deployment)
* [License](#license)

# About

<img alt="CCTeam logo" src="src/assets/logos/ccteam_logo_horizontal_red_white.svg" height="96"/>

This project holds the **showcase website** of the **CCTeam** mobile application, which is an application for managing
a motorbike racing club (members, tracks, events, lap times, etc.).

The website presents the application and its features with screenshots, links to the
[Google Play listing](https://play.google.com/store/apps/details?id=net.ccteam), and hosts the legal pages
(legal notice and privacy policy). Its content is in French.

See the [ccteam-flutter](https://github.com/Yann39/ccteam-flutter) repository for more information about the mobile
application, and the [ccteam-graphql](https://github.com/Yann39/ccteam-graphql) repository for its backend.

The website is fully static and uses only a few tools :

- **Astro** as static site generator (HTML output, image optimization, components)
- **Tailwind CSS** for styling, with the application colors declared as theme tokens
- **Fontsource Roboto** to self-host the font (no call to third-party servers)
- Plain **CSS** animations and a few lines of vanilla **JavaScript** (no animation library)
- **Caddy** to serve the generated files in a **Docker** container

Main features :

- Dark theme using the application colors, logo and lap time font
- Scroll reveal animations, 3D phone mockups in the hero section
- Animated lap around the Bresse track, synchronized with a lap timer
- Automatic "lite" mode that freezes the 3D scene on browsers that cannot keep up
- No cookie, no tracker, no external request

# Installation

To run the website locally :

1. Install **Node.js** 22 or later

2. Install the dependencies :

    ```bash
    npm install
    ```

3. Start the development server :

    ```bash
    npm run dev
    ```

The website is then available at http://localhost:4321.

# Usage

| Command           | Description                                         |
|-------------------|-----------------------------------------------------|
| `npm run dev`     | Start the development server with hot reload        |
| `npm run build`   | Generate the static website into the `dist/` folder |
| `npm run preview` | Serve the `dist/` folder locally to check the build |

## Lite mode

On load, the home page measures the real frame rate of the hero 3D scene for a few seconds. If the browser cannot keep
up (typically when hardware acceleration is disabled), the scene stays in 3D but stops moving. The result is logged in
the browser console and kept for the duration of the visit.

Both modes can be forced with a query parameter :

- `?lite=on` : force the lite mode
- `?lite=off` : force the full animations and forget the stored result

# Project structure

| What                                                     | Where                                                                |
|----------------------------------------------------------|----------------------------------------------------------------------|
| Play Store link, title, description, **legal information** | `src/config.ts`                                                      |
| Colors, fonts, animations                                | `src/styles/global.css`                                              |
| Home page (texts, sections)                              | `src/pages/index.astro`                                              |
| Legal pages                                              | `src/pages/mentions-legales.astro`, `src/pages/confidentialite.astro` |
| Reusable components (phone mockup, feature block, etc.)  | `src/components/`                                                    |
| Screenshots                                              | `src/assets/screens/`                                                |
| Track cover pictures                                     | `src/assets/tracks/`                                                 |
| Bresse track path used by the lap animation              | `src/assets/bresse-track.ts`                                         |
| Website domain                                           | `site` in `astro.config.mjs`                                         |

Notes :

- The `.png` screenshots (1080×2340) come from the Play Store listing, the `.jpg` ones (277×600) from the `doc` folder
  of the **ccteam-flutter** repository. To update a screenshot, simply replace the file, optimized versions are
  generated at build time.
- A picture added to `src/assets/tracks/` automatically appears in the scrolling track banner.
- The Bresse track path was computed from the `bresse_track` glyph of the application icon font.

# Deployment

The website is packaged as a **Docker** image : a first stage builds the static files with Node.js, the final image
only contains **Caddy** and the generated files.

```bash
docker compose up -d --build
```

The website is served over HTTP on port `80` of the container (port `8080` on the host by default, see
`docker-compose.yml`). TLS is left to the reverse proxy in front of it.

Before going live :

1. Fill in the legal information in `src/config.ts`
2. Set the final domain in `astro.config.mjs`

# License

[General Public License (GPL) v3](https://www.gnu.org/licenses/gpl-3.0.en.html)

This program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either
version 3 of the License, or (at your option) any later version.

This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
See the GNU General Public License for more details.

You should have received a copy of the GNU General Public License along with this program. If not, see <http://www.gnu.org/licenses/>.

## Exceptions

The **CCTeam** name and logo are not covered by this license: they remain the property of their owner and may not be
used without prior permission.

Third-party assets included in this repository (such as logos, fonts and pictures) are not covered by this license
either and remain the property of their respective owners.
