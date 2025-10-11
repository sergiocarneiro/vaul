# Vaul Development Guide

## Repository Structure
- **Source package**: `src/` - Drawer component library code
- **Test app**: `test/` - Next.js app with multiple drawer examples

## Testing & Verification
- Always verify behavior changes using the Next.js test app at `http://localhost:3000`.
- Start with `pnpm dev:test`.
- Use **Simple Browser** together with **Playwright** MCP tools to interact with and test drawer functionality.
