Implementation — Cinematic Wedding Reception Invitation
1. Objective and scope
Create a premium mobile-first invitation for Najah and Jalal, preserving the original reception artwork while matching the motion of https://ayisha-shahidrizwan.vercel.app/ as closely as verified references permit. Keep the baseline static architecture unless a demonstrated requirement justifies changing it. Target no additional paid tools.
Non-negotiable requirements
- Preserve the original artwork, names, dates, family information and reception venue.
- Preserve the reception date (27 December 2026), time (4–8 pm) and Levente Convention Centre, Moothedam, Nilambur, Kerala, as recorded in the baseline HTML.
- Preserve the existing location link: https://maps.app.goo.gl/CUJNTxKpmtaDgq9YA.
- Use only the appropriate envelope-opening portion of the source video; do not reveal conflicting ceremony details.
- No music, countdown, new decorative copy or invitation redesign.
- Page 6 is a background asset, not a standalone invitation page.
- Do not claim exact motion matching until verified visually.
2. Verified baseline
Inspected the supplied najah-jalal-reception-final.zip source files. The live GitHub working tree may differ; verify it before editing.
Component	Current implementation
HTML	Main invitation with four image sections (pages 2–5), initially inert and aria-hidden; fixed video gate with transparent accessible button
CSS	Fixed page-6 background, 620px maximum width, mobile video cover / desktop contain, responsive gaps, focus outlines
JavaScript	started and opened guards; user-triggered video playback; finish() unlocks invitation, resets scroll and removes gate; IntersectionObserver reveals later pages
Video	Muted, inline, preloaded; existing README records H.264 and source cut 0.5–5.4 seconds
Location	Invisible positioned link at left 40%, top 79%, width 20%, height 5% of reception section


Current animation timeline (code values)
Trigger	Behaviour	Timing
Initial load	Poster/video gate covers invitation; scrolling locked	Until tap
Tap	Button hidden; video plays	Source clip duration per existing README: about 4.9s
Video end or playback failure	Invitation unlocked, scroll reset, gate fades out	650ms ease
Gate cleanup	Gate removed	700ms after finish
Later page enters viewport	Fade from opacity 0 and translateY(24px) to normal	750ms ease; threshold 0.12
Reduced motion	Skip opening video; no reveal transition	Gate cleanup timer currently remains 700ms


Known limitations and risks
- Reference timing, camera movement, layering, scrolling and ending remain unverified; previous Codex requests encountered SSL/network errors.
- Current crossfade and scroll reveals are approximations, not measured reference motion.
- The mobile cover crop may cut off envelope artwork on unusual aspect ratios.
- A stalled video that neither rejects playback nor emits an error/end can leave the gate active; test and design a bounded fallback.
- No explicit closing sequence or focus transfer after gate removal is implemented.
- Fixed backgrounds may behave differently on mobile Safari; verify before changing.
- Location hotspot alignment and image text accessibility need visual/manual verification.
3. Asset inventory
Sizes are uncompressed file byte counts from the supplied baseline ZIP, not measured network transfers.
Asset	Bytes	Role
opening.mp4	3,548,023	Opening video
poster.jpg	129,417	Initial video poster
page-1.webp	541,538	Envelope artwork; not directly referenced in current HTML/CSS
page-2.webp	807,720	Main invitation
page-3.webp	837,760	Bride/family page
page-4.webp	833,766	Groom/family page
page-5.webp	821,498	Reception and location
page-6.webp	821,384	Background


Measure image dimensions, video codec/duration/frame rate and visual alignment locally before optimisation. Keep original assets unchanged unless an approved phase creates derived copies. Reference inputs available separately may include the original reception PDF, full MOV, reference screen recording and template ZIP; confirm their local paths and permissions. Keep private source material out of Git.
4. Reference analysis protocol
Use the local reference screen recording and template source if provided. Do not retry failed network requests without approval or disable TLS verification. Record observed timestamps for tap, envelope motion, video end, invitation reveal, scroll transitions and ending. Compare frames at equivalent viewport sizes. Distinguish source-code settings from observed playback. The exact reference values remain TBD until measured.
5. Proposed architecture
Keep HTML semantic and preserve artwork sections. Separate CSS layout from motion rules using named classes and CSS custom properties for approved timings. Keep JavaScript responsible for playback lifecycle, gate state, scroll reveals and fallback handling. Proposed state flow: idle → opening → revealing → invitation → optional closing state. Make completion idempotent. Prefer transform and opacity for animation; use requestAnimationFrame only where continuous scroll effects require it. Avoid adding dependencies unless justified and approved.
6. Implementation phases and acceptance criteria
Phase 0 — Analysis and documentation
- [x] Inspect supplied baseline source and asset inventory.
- [ ] Review README and this roadmap with owner.
- [ ] Verify current working tree and reference recording.
- [ ] Measure reference motion and document unresolved details.
Acceptance: verified baseline and explicit reference gaps; no source changes.
Phase 1 — Asset preparation
- [ ] Measure media metadata and inspect opening clip boundaries.
- [ ] Confirm no conflicting ceremony text appears.
- [ ] Compare poster, video final frame and invitation first frame.
- [ ] Prepare derived assets only if needed and approved.
Acceptance: original artwork preserved; assets suitable for target mobile viewport.
Phase 2 — Cinematic opening
- [ ] Match tap interaction, envelope movement, crop and playback timing to verified reference.
- [ ] Prevent duplicate playback and handle slow or failed video.
- [ ] Verify muted inline playback and reduced-motion skip.
Acceptance: one tap opens the invitation reliably without visible unintended content.
Phase 3 — Video-to-invitation transition
- [ ] Compare final video frame with page-2 composition.
- [ ] Tune opacity, scale, translation and easing using measured reference values.
- [ ] Avoid blank frames, scroll jumps and premature interaction.
- [ ] Transfer focus to appropriate invitation content.
Acceptance: visually continuous reveal and usable invitation after playback or fallback.
Phase 4 — Invitation artwork reveal
- [ ] Preserve page order, aspect ratios and original artwork.
- [ ] Match first-page framing and spacing.
- [ ] Verify reception location hotspot and accessible name.
Acceptance: artwork remains readable and unchanged; map link works.
Phase 5 — Scroll-driven motion
- [ ] Measure reference page reveal triggers and motion direction.
- [ ] Implement only verified or explicitly approved effects.
- [ ] Add parallax only if supported by reference or approved.
- [ ] Test reverse scrolling and reduced motion.
Acceptance: smooth scrolling without hidden content, jank or layout shifts.
Phase 6 — Closing animation
- [ ] Identify reference ending from recording.
- [ ] Implement approved ending using existing artwork/background.
- [ ] Avoid adding new text or a separate page-6 section.
Acceptance: ending matches approved reference behaviour; normal scrolling remains usable.
Phase 7 — Responsive layout
- [ ] Test small phones, tall phones, tablets and desktop.
- [ ] Verify video crop, safe areas, dynamic viewport height and fixed background.
- [ ] Check landscape orientation and zoom.
Acceptance: no horizontal overflow, clipped critical content or inaccessible controls.
Phase 8 — Performance and accessibility
- [ ] Measure initial load and video startup on throttled network.
- [ ] Optimise asset loading without degrading original artwork.
- [ ] Test keyboard navigation, focus, image descriptions and reduced motion.
- [ ] Ensure a bounded recovery path for stalled video.
Acceptance: usable on slower connections and with motion disabled; no unnecessary paid services.
Phase 9 — QA and visual comparison
- [ ] Test iOS Safari, Android Chrome, desktop Safari and Chrome.
- [ ] Test normal tap, rapid taps, playback rejection, stalled video and reload.
- [ ] Compare opening, transition, scroll and ending against reference recording.
- [ ] Verify all invitation details and location link.
- [ ] Record differences and obtain owner approval.
Acceptance: approved visual comparison and no blocking functional defects.
Phase 10 — Deployment
- [ ] Review Git diff and confirm only intended public files are tracked.
- [ ] Obtain consent for publication of family artwork.
- [ ] Merge approved feature branch into main.
- [ ] Import into Vercel as a static site and test production URL.
Acceptance: approved public invitation works on target devices.
7. Target animation specification (pending measurement)
Sequence	Properties to measure	Target
Envelope idle	Framing, scale, initial motion	TBD
Opening	Clip duration, camera movement, crop	TBD
Invitation transition	Delay, opacity, scale, easing	TBD
Page reveals	Trigger, distance, duration, stagger	TBD
Closing	Composition, trigger, timing	TBD


Do not replace TBD with invented reference values. Baseline values in section 2 may be used as temporary defaults, explicitly labelled as such.
8. Git and Codex working rules
- Read README.md and IMPLEMENTATION.md at the start of every development session.
- Check git status and git branch --show-current before edits.
- Preserve main; work on feature/cinematic-animation.
- Implement only the approved phase. Ask before installing dependencies, accessing external sources or altering original assets.
- Never disable security checks to bypass network failures.
- Update the checklist, measured values, test results and decision log after each phase.
- Review git diff and git diff --check; do not commit, push, merge or deploy without approval.
- Do not claim tests passed unless actually run. Record blockers and remaining visual differences.
9. Decision log and open questions
Decision / question	Status
Retain vanilla HTML/CSS/JS	Proposed default based on baseline
Preserve original reception artwork and silent opening	Required
Exact reference motion and ending	Pending local visual analysis
Additional derived media or animation library	Not approved; assess only if necessary
Actual GitHub branch contents and device testing	Pending verification
Public deployment and consent	Pending owner approval


10. Phase completion record
For each completed phase, record date, changed files, verified behaviour, test evidence, unresolved issues, and owner approval. No animation implementation phase has been marked complete by this document.