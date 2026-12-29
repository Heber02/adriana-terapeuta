# Project architecture
- Use TanStack Start with the landing page in src/routes/index.tsx; the project is a single-page editorial experience with section navigation.
- Keep visual tokens and responsive editorial styling in src/styles.css to preserve a consistent brand palette.
- Keep app photography as real binary files committed in src/assets and import them, so the published site serves images from its own origin instead of an external CDN.
