# Python Documentation (Next.js + TypeScript)

This project is a rebuild of the FreeCodeCamp **Technical Documentation Page** challenge using
[Next.js](https://nextjs.org/) and TypeScript. It presents Python programming fundamentals with
navigable sections, rich formatting, and helpful code snippets.

## Features

- **Static Generation with Next.js** – The documentation is rendered as a performant Next.js page.
- **TypeScript Support** – Components and configuration are written with type safety in mind.
- **Responsive Layout** – A fixed sidebar navigation collapses gracefully on smaller screens.
- **Scroll to Top Button** – A client-side component smoothly scrolls the reader back to the top.
- **Code Samples** – Inline and block code samples illustrate Python syntax and best practices.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the development server:
   ```bash
   npm run dev
   ```
3. Open [http://localhost:3000](http://localhost:3000) in your browser to view the site.

The page is generated statically, so you can also create an optimized production build with:

```bash
npm run build
npm start
```

## Project Structure

```
app/
  layout.tsx      # Root layout with global styles and metadata
  page.tsx        # Main documentation page
  globals.css     # Global styles for the application
components/
  ScrollToTopButton.tsx  # Client-side scroll to top interaction
public/
  python-logo.png        # Python logo used in the navigation sidebar
```

## License

MIT License

Copyright (c) 2024 Muyivu Shafiq

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
