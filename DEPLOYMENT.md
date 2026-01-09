# Deployment Guide for Portfolio App

This is a React application built with Vite. You can deploy it easily using platforms like Vercel, Netlify, or GitHub Pages.

## Option 1: Deploy to Vercel (Recommended)

Vercel is optimized for frontend frameworks and requires zero configuration for Vite.

1.  **Push your code to GitHub/GitLab/Bitbucket.**
2.  **Sign up/Login to [Vercel](https://vercel.com/).**
3.  **Click "Add New..." -> "Project".**
4.  **Import your repository.**
5.  **Configure Project:**
    *   **Framework Preset:** Vite (should be detected automatically)
    *   **Root Directory:** `./`
    *   **Build Command:** `npm run build`
    *   **Output Directory:** `dist`
6.  **Click "Deploy".**

## Option 2: Deploy to Netlify

Netlify is another excellent option for static site hosting.

1.  **Push your code to GitHub.**
2.  **Sign up/Login to [Netlify](https://www.netlify.com/).**
3.  **Click "Add new site" -> "Import from existing project".**
4.  **Connect your Git provider.**
5.  **Select your repository.**
6.  **Build Settings:**
    *   **Base directory:** (leave empty)
    *   **Build command:** `npm run build`
    *   **Publish directory:** `dist`
7.  **Click "Deploy site".**

## Option 3: GitHub Pages

To deploy to GitHub Pages, you need to configure the base path in `vite.config.js`.

1.  **Update `vite.config.js`:**
    ```javascript
    import { defineConfig } from 'vite'
    import react from '@vitejs/plugin-react'

    // https://vitejs.dev/config/
    export default defineConfig({
      plugins: [react()],
      base: '/your-repo-name/', // Replace with your repository name
    })
    ```
2.  **Build the project:**
    ```bash
    npm run build
    ```
3.  **Push the `dist` folder** to a `gh-pages` branch or configure GitHub Actions to build and deploy.

## Important Note on Client-Side Routing

Since this is a Single Page Application (SPA), if you add multiple pages (routes) in the future, you might need to configure a rewrite rule on your host to redirect all requests to `index.html`.
*   **Vercel:** Automatically handles this.
*   **Netlify:** Create a `_redirects` file in the `public` folder with the content: `/* /index.html 200`.
