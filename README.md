# HappyEducation

Website for programs in math, reading, programming and research. Built with React, TypeScript and Vite.

```sh
npm install
npm run dev      # local development
npm run build    # type-check and build to dist/
```

- `src/data/site.ts`: organization name and contact email
- `src/data/programs.ts`: program descriptions, grade levels and sample questions
- `src/data/courses.ts`: the class schedule shown on the Courses page
- `src/data/gallery.ts`: which photos in `public/gallery` the Gallery page shows
- `src/styles.css`: colors, type and layout

Pushing to `main` deploys the site to GitHub Pages at myhappyeducation.com. When adding a page, also add its path to the route list in `.github/workflows/deploy.yml`.
