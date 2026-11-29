# Portfolio Spec — "Select Your Build"

You are building my hands-on project portfolio at **kelliechung.github.io**. Its main audience is admissions readers (RSI asks for "a well-organized, publicly available portfolio" of hands-on, maker or design projects, and explicitly *not* a resume or generic personal webpage), plus employers and other programs. It has to be **fun and memorable, but a reader must reach the substance of any project in 2 clicks or less.**

Work in phases (see bottom). Stop after each phase so I can review. **Never invent facts about my projects.** Where content is missing, put a clearly marked `TODO:` placeholder and give me a list of questions to answer.

---

## Concept

The homepage is an original **fighting-game-style character select screen**. Each project is a "fighter," drawn as a hand-drawn chibi character. Selecting a fighter opens that project's page, which tells the build story as a short **comic strip** and then goes deep in a **Behind the Scenes** section.

Vibe: cute and playful, with bold black ink outlines, a soft pastel palette and a hand-drawn feel. It should be clearly original. Do **not** copy the UI, logos, characters, fonts or sounds of any real game (Smash, Street Fighter, etc.) or any real brand or K-pop group.

## Tech

- Vite + React + TypeScript, Framer Motion for animation, React Router.
- Deploy to GitHub Pages with a GitHub Actions workflow that builds on every push to `main`. Add the SPA fallback (copy `index.html` to `404.html` in the build) so deep links like `/project/frc` work.
- Fully static, with no backend.
- Explain the one-time GitHub setup steps to me (repo name, Settings → Pages → Source: GitHub Actions).

## Data model (everything is data-driven)

Each project lives in `src/content/projects/<id>.ts` (or JSON), so adding a project means adding one file. Fields:

```
id, name, title (e.g. "The Sharpshooter"), team ("hardware" | "software"),
status ("complete" | "in-progress" | "demo"), tagline, specialMove,
stats { hardware, software, aiCv, realWorldData, difficulty }  // 1–5, placeholders for me to tune
myRole, teamCredits, tags[], techStack[],
portrait (image path), color (accent hex),
links { live?, repo?, video? (YouTube id) },
episodes[] { title, panels[] { image?, caption, speech? } },
behindTheScenes { problem, approach, iterations[], technicalDetails (markdown), results, nextSteps },
gallery[] { src, alt, caption }, credits?
```

Also add a `locked` placeholder entry type for "???" Coming Soon slots.

## Roster (what I know so far; fill everything else with TODOs)

**Team Hardware** (top row, with the cursor starting on FRC)
1. **FRC Shoot-on-the-Move**, "The Sharpshooter," special move *Velocity-Compensated Shot*. I'm the team's lead programmer. Shoot-on-the-move using pose estimation was the robot's core algorithm, and the team won a regional in the REBUILT season. It was a team effort: I worked on it but didn't code it alone. `myRole` must make that distinction precise.
2. **Camera-Controlled Mouse**, "The Mind-Reader," *Hand-Tracking Cursor*. A computer vision project that controls the cursor via webcam.
3. **Hardware Pong**, "The Retro Twins," *LED Matrix Rally*. Pong on an LED matrix. The size is TBD (maybe 16×16), so leave it as a TODO.
4. **Thief Catcher**, "The Night Guard," *Motion Alarm Ambush*. A motion-sensor intruder alarm.
5. **BOBO Butler**, "The Speedrunner," *24-Hour Build*. A 3D-printed desk organizer (pen holder, Instax photo holder) with a Raspberry Pi Pico + LCD + rotary encoder messaging device, built as a gift in under 24 hours. Present it as a fun speed build.

**Team Software**
6. **Lodestar**, "The Navigator," *Canvas Auto-Sync*. A student planner app that auto-syncs with Canvas.
7. **HaloSim**, "The Moonwalker," *Sunlight & Earth-Link Forecast*. My NASA Space Apps Challenge 2026 team project (live at https://halosim.vercel.app). It's a web-based Lunar Landing Site Navigator for judging whether a lander could survive at a candidate site near the Moon's south pole: you stand at a site, look around in 3D, and see when sunlight is available for power and when there's contact with Earth. It uses NASA LOLA terrain data with JPL-validated Sun/Earth positions, covers 9 south-pole sites, and includes a Moon Base game about lunar ice. Credits: the UI art is a recolored Sprout Lands asset pack and the 3D models are from NASA. Keep those credits on the page. Team project: TODO for my exact role vs. my teammate's.
8. **DAOtown**, "The Mayor," *Student Hub Summon*. A student hub platform for my school (Davidson Academy Online). Status: demo / in development, with a visible badge.

Plus 1–2 **"???" locked slots** (silhouette, "Coming Soon").

## Homepage: character select

- Title area with my name and a one-line intro (TODO), plus a small **Player 1 card** (my chibi avatar, "Main: Robotics / CV") that opens a short About section with contact links and a resume link.
- **Two labeled rows:** Team Hardware, then Team Software, then the locked slots.
- **Big preview panel** that updates on hover/focus: large portrait with an idle bob animation, name, title, tagline, special move, animated stat bars, team and status badges.
- **Select** (click / Enter) plays a short, satisfying "PLAYER READY" splash (under 600 ms), then routes to the project page.
- Keyboard: arrow keys move the selection, Enter selects. There's a visible focus ring throughout.
- An always-visible **"View as list"** toggle that shows a plain, scannable project list for readers who want no game UI.
- Optional sound effects, **muted by default**, with a mute toggle.
- On mobile, the grid becomes a horizontal or stacked card picker with the preview above it, and it must feel good on a phone.

## Project page

1. **Hero:** portrait, name/title, tagline, status, tags, tech stack, **My Role** (prominent), and buttons: ▶ Live demo / Repo / Video. Add a sticky **"Skip to Behind the Scenes"** button.
2. **Episodes (comic build story):** 1–4 episodes, each a 4–6 panel comic strip (CSS grid of panels with ink borders, captions and speech bubbles). Panels support my scanned drawings. Until those exist, render styled placeholder panels showing the caption text. Suggested arc: *The Problem → Nothing Works → The Breakthrough → Finale*.
3. **Demo:** embedded YouTube video (lazy-loaded, using `youtube-nocookie`), live iframe or GIF.
4. **Behind the Scenes:** problem, approach, iterations/failures, technical details (render markdown with code blocks and diagrams), results, next steps, team credits. This is the serious section, so make it clean and readable.
5. **Gallery:** lazy-loaded WebP images with a lightbox.
6. Prev/next fighter navigation and a "Back to Select" button.

## Art pipeline

I draw traditionally (black fineliner on white paper) and will photograph or scan my drawings.
- Add `tools/process-art.py` (Pillow + OpenCV) that takes images in `art/raw/`, crops, boosts contrast, removes the white background to transparency, cleans the lines and exports a trimmed transparent PNG/WebP to `public/art/`. Add an optional `--svg` flag that vectorizes using potrace. Include setup instructions.
- Add `tools/optimize-images` to compress photos to WebP under 300 KB.
- Until my art exists, use simple original placeholder silhouettes so the layout works.

## Design system

- Pastel palette (about 5 colors plus ink black and off-white) defined as CSS variables. Each fighter gets an accent color.
- Thick ink outlines, slightly imperfect hand-drawn borders and paper texture, used subtly.
- One rounded, chunky display font for headings and a highly readable body font (Google Fonts, self-hosted).
- Body text at least 16px with good contrast. Behind the Scenes must read like a clean article.

## Quality bar

- `prefers-reduced-motion` disables nonessential animation.
- Keyboard accessible, with alt text on every image, semantic HTML, and an AA contrast pass.
- Lighthouse 90+ on Performance, Accessibility and SEO. Lazy-load media.
- Title, meta description, favicon and an Open Graph preview image.
- Works on Safari, Chrome and mobile.

## Phases (stop after each one for my review)

1. **Scaffold:** Vite project, deploy workflow, data model, all 8 project files with known facts plus TODOs, plain list view, basic project page. Deploy it.
2. **Character select:** grid, preview panel, stats, keyboard navigation, transitions, mobile layout, placeholder portraits.
3. **Project pages:** comic episode component, Behind the Scenes, demo embed, gallery, navigation.
4. **Polish:** art pipeline scripts, design system pass, sound toggle, accessibility/performance/SEO pass. Then give me a list of every remaining `TODO:` and the questions I need to answer.

Optional stretch (only after phase 4, if I ask): a toggleable "danmaku" mode where short fun comments float across a project's comic or video, Bilibili-style.