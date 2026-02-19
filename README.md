# Lead Tutors Academy

Lead Tutors Academy is a modern marketing and lead-generation site for a tutoring company. It showcases private tutoring, test prep, and study skills support, and includes a resource library with long-form articles for parents and students.

The site is built as a single-page React application with client-side routing and responsive design.

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- React Router
- EmailJS (for contact/lead capture)

## Features

- Hero and program sections tailored for parents and students
- Dedicated Tutors page with matching wizard and subject directory
- Resource Library with:
  - `/resources` gallery view
  - `/resources/:slug` article detail pages
- Legal pages (Privacy Policy, Terms of Use)
- Responsive layout for desktop and mobile

## Getting Started

### Prerequisites

- Node.js (v18 or later recommended)

### Install and Run Locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open the URL printed in your terminal (usually `http://localhost:5173`) in your browser.

## Build for Production

To create an optimized production build:

```bash
npm run build
```

To preview the built app locally:

```bash
npm run preview
```
