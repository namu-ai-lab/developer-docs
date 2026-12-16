# developer-docs: the public Namu API docs

Agent map, not a manual. Truth order: the Namu API's behaviour (the gateway code) > `api-reference/openapi.yaml` > these pages.

## What this repository is
A public Mintlify site for the Namu API (speech recognition, speech synthesis, translation, voice agent; Hausa, Zarma,
French), laid out like developers.openai.com: tabs Overview, Models, Text to speech, Speech to text, Translation,
Voice agent, Production, API reference (generated from `api-reference/openapi.yaml`). Look and frame: `style.css` on the
Mint theme.
Every push to `main` deploys. Internal knowledge lives in the private hub (`namu-ai-lab/namu-docs`), reachable through
the namu MCP server (namu plugin): run `/namu:web` or `/namu:cloud`, or call `team_context` and `api_catalog`, before changing facts.

## Commands
- Preview: `npm i -g mint && mint dev` (Node 20 or 22)
- Check: `mint broken-links` and `mint validate`

## Rules
- Public copy: run the namu MCP tool `check_copy` (or `/namu:copy`, or `copy_check.py` from the namu plugin) on every page you change. No
  invented numbers, no unproven firsts, no unbuilt features, no em dashes.
- Every API fact must match the gateway; change `api-reference/openapi.yaml`, the page and `resources/changelog.mdx` together.
- The libraries are `namu-ai` on PyPI and npm (`namu-ai-lab/namu-sdks`); keep `sdks/python.mdx` and `sdks/javascript.mdx` in step with them.
- Video frames (`snippets/video.jsx` `VideoSlot`) stay empty until a real video link exists; MAINTAINING.md lists them.
- `consent.js` (run by Mintlify on every page) loads Google Analytics in Consent Mode with the cookie card, as on namuai-lab.com. Keep it the only GA loader: do not add `integrations.ga4` in docs.json, which would load GA twice.
- `assistant.js` (run by Mintlify on every page) adds « Namu », the assistant: a bubble that opens the platform's
  conversation in a frame (platform.namuai-lab.com/[lang]/assistant). Nothing loads until it is tapped. Its knowledge
  lives in the platform repository (`src/assistant`), so a docs change that matters to it goes there too.
- Never name what runs behind the API in a public page: no model providers or routers, no upstream models, no cloud or hosting vendors. Say what Namu does and keeps, not what it runs on (the founder, 27 Nov 2026).
- Voices are a language and a number (`"language": "ha", "voice": "female-1"`). Never write a speaker's name or an older voice id anywhere in this repo, URLs included; never say whose voice a number is.
- Hausa and Zarma examples are marked for native review.
