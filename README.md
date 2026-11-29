Najah & Jalal — Cinematic Wedding Reception Invitation
A mobile-first digital wedding reception invitation that preserves the original invitation artwork and combines a tap-to-open cinematic video with a scrollable invitation experience.
Project status
The standalone baseline website is available. Cinematic motion refinement is planned on feature/cinematic-animation. The current transitions are not an exact reproduction of the reference.

Motion reference: https://ayisha-shahidrizwan.vercel.app/
Features
- Tap-to-open, muted cinematic envelope video.
- Original reception artwork rendered as WebP images.
- Video-to-invitation crossfade and scroll-triggered reveals.
- Google Maps venue link over the existing location text.
- Reduced-motion support and basic video playback failure handling.
- Responsive layout with a 620px maximum invitation width.
Planned improvements include seamless opening continuity, reference-matched scrolling, a closing sequence, accessibility and mobile performance testing. No music, countdown or new invitation copy is planned.
Technology stack
HTML5, CSS3, vanilla JavaScript, WebP, JPEG and H.264 MP4. No framework, package installation, backend or build step is required for the baseline.
Project structure
invitation_website/
├── assets/
│   ├── opening.mp4
│   ├── poster.jpg
│   ├── page-1.webp
│   ├── page-2.webp
│   ├── page-3.webp
│   ├── page-4.webp
│   ├── page-5.webp
│   └── page-6.webp
├── index.html
├── style.css
├── script.js
├── README.md
└── IMPLEMENTATION.md
Run locally
git clone https://github.com/railwayard/invitation_website.git
cd invitation_website
python3 -m http.server 8000
Open http://localhost:8000. Tap the invitation to start. Press Ctrl+C in the terminal to stop the server.
Development workflow
Keep main as the stable baseline. Work on feature/cinematic-animation; if it already exists, switch to it rather than creating it again.
git switch feature/cinematic-animation
git status
Read [IMPLEMENTATION.md](IMPLEMENTATION.md) before making changes. Implement and test one approved phase at a time. Review diffs before committing; merge and deploy only after approval.
Deployment on Vercel
Import the GitHub repository into Vercel. Select Other as the framework preset, use the repository root, leave the build command empty and serve the static root files (output directory . if an explicit setting is required). No environment variables are required by the baseline. Test the deployment on iOS Safari and Android Chrome before sharing.
Content and privacy
Preserve the original artwork, reception details and existing location link. Do not substitute Nikah details from the source video. The artwork contains personal family information; obtain permission before public deployment and do not publish original reference recordings or unrelated source assets without consent. No third-party asset license is implied by this repository.
Documentation
See [IMPLEMENTATION.md](IMPLEMENTATION.md) for the technical baseline, animation plan, acceptance criteria and progress tracker.
