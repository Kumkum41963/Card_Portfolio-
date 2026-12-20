# Kumkum's Profile Card

A responsive, interactive digital business card built with React and Vite. It introduces Kumkum, brings profile and contact links together, and flips to show experience details.

## Screenshots

| Profile | Experience |
| --- | --- |
| ![Profile card showing Kumkum's introduction and links](public/screenshots/profile-card.png) | ![Experience card showing the Texas Instruments internship](public/screenshots/experience-card.png) |

## Features

- **Two-sided profile card:** switch between an about section and an experience section with an animated 3D flip.
- **Dark and light themes:** toggle themes from the avatar control; the selected theme is saved in local storage.
- **Profile and contact links:** quick access to LinkedIn, GitHub, résumé, email, college, and portfolio.
- **Phone contact control:** reveal the phone number and open it with the device's phone handler.
- **Profile information popover:** open a compact panel with a link to the portfolio.
- **Responsive, accessible interface:** adapts to narrow screens, includes keyboard focus indicators and descriptive labels, and respects reduced-motion preferences.

## Run locally

You’ll need Node.js and npm installed.

```bash
npm install
npm run dev
```

Vite prints a local URL in the terminal when the development server is ready.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run build` | Create a production build in `dist`. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Run ESLint. |

## Customize

- Update profile details and links in `src/App.jsx`.
- Adjust layout, colors, and responsive styles in `src/App.css`.
- Replace the avatar images in `public/` to use different light- and dark-theme artwork.
- The screenshots displayed above are stored in `public/screenshots/`.
