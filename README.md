# DPN Intelligence

**Discover. Understand. Navigate.**

DPN Intelligence is the unified DPN search and discovery platform. The experience is designed to feel immediately familiar to people who use Google and Chrome, while providing a distinctly DPN-powered search layer.

## Current milestone

The first milestone establishes the responsive web experience and project foundation:
- Chrome-inspired browser-like interface
- Universal, Web, Images, Videos, News, Code, and DPN Search modes
- ASTRA assistant presence and entry point
- DPN black, white, and red visual system
- Clear separation between public web search and permission-aware DPN search

## Development

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Product principles

1. Search should feel simple and familiar.
2. DPN features should be powerful without cluttering the main experience.
3. ASTRA is the assistant's visual identity; Diesel is not a homepage character.
4. Internal DPN content must respect identity, clearance, and document-level permissions.
5. Never imply that a search provider, crawler, or AI capability is connected until it is implemented and verified.

## Architecture

The web application is the presentation layer. Search providers, the DPN index, identity, crawler, and AI services will be integrated behind typed service boundaries as the project grows.
