# Portfolio — Yanis Moussaoui

Static portfolio (HTML + CSS, no build step), bilingual FR / EN, dark theme, tailored to the
*Real-Time Visual Servoing for Industrial Robotics* internship (Zone 404 Mars Lab, MAJI Group).
No email, phone or LinkedIn is published on the page.

## Publish on GitHub Pages

1. Create a public repository, for example `stage-portfolio`.
2. Upload `index.html`, `style.css` and `README.md`.
3. Repository **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*,
   Branch = `main`, folder = `/ (root)`.
4. Your site will be live at `https://<your-username>.github.io/<repo-name>/` after a minute or two.

## One thing to set in `index.html` (bottom, in the `<script>` block)

- `GITHUB_USER`: your GitHub username. Until it is set, the GitHub button and the "View the code" links stay hidden.

Project repo names expected by the cards (change the `data-repo` attributes if yours differ):
`rl-manipulator`, `limo-obstacle-avoidance`, `line-follower-robot`.

## Where to change things

- **Colors / dark tone:** the `:root` block at the top of `style.css`.
- **Experience layout:** the `#experience` rules in `style.css`.
- **Content and texts:** `index.html`; each text exists twice, once in `class="fr"` and once in `class="en"`.
- **Hero animation:** the `<svg id="robotAnim">` in `index.html` and the script at the bottom.
