# HappyEducation

Website for K–12 programs in math, reading, programming and research. Built with React, TypeScript and Vite.

```sh
npm install
npm run dev      # local development
npm run build    # type-check and build to dist/
```

- `src/data/site.ts`: organization name and contact email (replace the placeholder before launch)
- `src/data/programs.ts`: program descriptions, grade levels and sample questions
- `src/styles.css`: colors, type and layout

The site uses client-side routes, so the host must serve `index.html` for unknown paths.
