# Anand Skills MCP

A public, stateless Cloudflare Worker exposing selected local `SKILL.md` files as MCP tools. Each tool's description comes from the skill front matter and calling it returns the complete skill.

## Build

Edit `SKILLS` in `build.py`, then run from any directory:

```bash
uv run ~/anand-skill-mcp/build.py
```

This regenerates the embedded `index.ts`. No skill files are needed at deploy time.

## Run and deploy

```bash
npm install --no-package-lock
npm run dev       # http://localhost:8787/mcp
npm run deploy    # https://anand-skill-mcp.sanand.workers.dev/mcp
```

Use the deployed `https://anand-skill-mcp.sanand.workers.dev/mcp` URL as a custom connector in an MCP client.

This server has no authentication. Include only skills safe to publish.

<!--

31 Jul 2026: Created. https://chatgpt.com/c/6a6c8d70-e9f8-83ec-8992-41243cad279f

-->
