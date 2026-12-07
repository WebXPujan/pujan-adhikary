# Welcome to your Lovable project

## Writing blog posts

The blog is file-based and needs no CMS. To add a post, create a `.tsx` file in
`src/content/posts/` using `7en-ai.tsx` as an example. Export a `metadata` object
with a unique URL `slug`, `title`, `description`, `category`, and `readingTime`,
and default-export a React component containing the article. The post appears
automatically at `/blog/<slug>` and on `/blog` after the site is rebuilt and deployed.

Optionally add `date: "YYYY-MM-DD"` to `metadata` to order posts newest first;
undated posts appear after dated posts. Set `draft: true` to label an unfinished
post. Drafts are still publicly visible, so do not put private material in them.
Add approved images to `public/` and reference them from the article with
descriptive alt text. The 7en.ai article needs its design decisions and outcomes
verified and its anonymized screenshots added before removing the draft label.

## Project info

**URL**: https://lovable.dev/projects/8d2cc223-4cff-414c-9f98-e827e7ffcf8a

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/8d2cc223-4cff-414c-9f98-e827e7ffcf8a) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with .

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/8d2cc223-4cff-414c-9f98-e827e7ffcf8a) and click on Share -> Publish.

## I want to use a custom domain - is that possible?

We don't support custom domains (yet). If you want to deploy your project under your own domain then we recommend using Netlify. Visit our docs for more details: [Custom domains](https://docs.lovable.dev/tips-tricks/custom-domain/)
