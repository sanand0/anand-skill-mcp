# Prompts

## Migrate to cf, 04 Nov 2026

<!--
cd ~/code/anand-skill-mcp
codex --model gpt-6.1-terra --config model_reasoning_effort=medium
-->

Migrate from wrangler to `cf` CLI. Remove unnecessary dependencies. Test and commit.

<!-- codex resume 01a1a6ad-d460-78e1-8aa7-37f7f4aff3ef -->

## Dynamically update skills, 26 Aug 2026

<!--
cd ~/code/anand-skill-mcp
dev.sh -p ~/code/blog:ro,~/code/scripts:ro -- codex --yolo --model gpt-5.6-sol --config model_reasoning_effort=medium
-->

Update build.py to dynamically pick up skills from ~/code/scripts/agents and ~/code/blog/pages.
Use this as an opportunity to simplify the code.

---

It's OK if you can't access the files there. Just proceed.

---

Don't include skills in second-level directories (e.g. .system) - just first level.

<!-- codex resume 01a03c0b-5884-7732-b556-6b1e643a0744 --yolo -->
