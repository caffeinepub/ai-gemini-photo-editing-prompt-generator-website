# Specification

## Summary
**Goal:** Build a responsive single-page Gemini photo-editing prompt generator with presets, prompt actions, and Internet Identity–backed saving/history.

**Planned changes:**
- Create a single-page responsive form with labeled fields for: edit goal/description, subject details, desired style, lighting, composition/crop, color/tone, realism level, constraints (must not change), and optional negative instructions.
- Generate one consolidated Gemini photo-editing prompt string from the structured inputs and display it as editable plain text in a text area.
- Add preset templates (Portrait Retouch, Background Remove/Replace, Product Photo Cleanup, Color Grade, Object Removal, Upscale/Sharpen) that prefill/configure fields, plus an expandable Advanced section (camera/lens metadata, aspect ratio, output quality notes, step-by-step edit instructions).
- Add prompt actions: Copy to clipboard (with success state), Download as .txt, and Clear/Reset (to defaults or preset defaults).
- Implement Internet Identity sign-in UI; when signed in, allow saving prompts with title + timestamp and a History list to view/load, rename/title, and delete saved prompts.
- Backend (single Motoko actor): persistent per-user prompt storage keyed by caller principal with create/list/get/delete methods and stable storage across upgrades.
- Apply a coherent distinctive visual theme (typography/spacing/colors) avoiding a blue/purple-dominant gradient look; visually separate form/output/history sections.
- Add and render generated static assets (logo + hero/illustration) served from `frontend/public/assets/generated`.

**User-visible outcome:** Users can generate and edit a Gemini photo-editing prompt from structured inputs, use presets and advanced options, copy/download/reset the prompt, and—after signing in with Internet Identity—save prompts and manage a persistent history.
