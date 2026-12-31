# Welcome to your Lovable project

## Private MWML page

The interactive instant camera is mounted in the password-protected `/mwml`.
For styling with sample memories, run `npm run dev` and open `/mwml-preview`.
This development-only preview and its sample data are not included in production.
It develops one portrait 1:1.5 polaroid at a time (including its white border),
with a matching 900 × 1350 PNG export. A full-width square (1:1) photograph
sits above the month, year, title, and loving message in handwriting-style text.
Sample captions are in Nepali, with AD dates written in Devanagari numerals.
The supplied Aakul-4 font renders dates, and MKali renders titles, messages, and
the closing note, including in enlarged views and PNGs. Titles and descriptions
use larger lettering for readability without enlarging the month/year heading.
Their legacy-encoded `lettering` strings are kept separate from readable Unicode
text for accessibility.
Aakul-4 needs explicit `a` vertical-stroke glyphs to complete some consonants
(for example, `janavarI` renders January); its mapping differs from MKali.
Fonts are scoped to MWML polaroids; public pages are unchanged. The camera
artwork and font assets are public, but memory photos and captions are not.
Memories without legacy lettering retain the existing handwriting fonts.
After ejection the photograph stays black for one second, fades in over one
second, and then the handwriting appears letter by letter. Reduced motion shows
the finished photo and note immediately. Save or tear off
the current photo before taking another; the shutter also stays locked during
development, downloading, and the tear animation. Failed downloads leave the
photo available to retry. The welcome tutorial explains swiping right to save
a PNG and left to tear off the photo. Arrow Right saves; Enter or Arrow Left
tears. Buttons provide alternatives, and the tutorial can be reopened.
The preview uses the generated mint camera artwork in `src/assets/mwml-camera.png`
with its backdrop removed. The camera faces upward, slightly below the bottom edge of a dark
scene, with its interactive red shutter on the right. Photos eject upward,
with clipping below the slot and free sideways movement above it.
Torn photos are clipped onto an elastic string with small glowing yellow bulbs.
Newly hung photos appear first, and the gallery returns to the beginning.
Tap a clipped photo (or press Enter/Space when focused) to view its complete
polaroid larger. Download its 900 × 1350 PNG from this view without removing
it from the string; failed downloads show an error and can be retried.
Close with the close button, Escape, or by tapping outside.
Drag the string or a clipped photo to tug and sway the line; Enter/Space on
the string provides a keyboard alternative. Reduced motion disables swaying. When the string fills
up, drag sideways on the background, string, or a photo to browse without a
visible scrollbar; vertical drags still tug the string. Left/Right arrow keys
also browse the focused gallery. Hung photos remain until page reload.
Optional synthesized sound is adapted
from the supplied Aakash Mehra component: button clicks, motor chatter and
paper hiss, completion tones, and tearing crackles. Sound starts muted and
can be toggled during printing.
Private memories are fetched from `/mwml?memories=1` after authentication.
The welcome image uses `/mwml?image=cover`; it is not a dated printed memory.

Only `/mwml` is password-protected; other routes remain public. In the Vercel
project settings, set `MWML_PASSWORD` to a strong, unique password of at least
16 characters (and no more than 1024) for each deployment environment, then
redeploy. Without it, the
page fails closed. Use HTTPS; sessions expire after eight hours, and changing the
password invalidates existing sessions. Configure Vercel rate limiting for
`/mwml` and `/api/mwml` to limit password guessing.

Set these additional server-only Vercel variables:

- `SUPABASE_URL` and `SUPABASE_SECRET_KEY` for private Storage access.
- `MWML_MEMORIES_JSON`: a JSON array of memory records, in printing order.
  Each record has `year` (AD), `month` (English month name), `image` (allowed
  Storage key), `title`, `message`, and `photoAlt`. Optional `lettering` contains
  font-encoded `date`, `title`, `message`, `footer`, and Unicode `dateLabel`.
  Keep real captions here, never in frontend source or a public repository.

Use the private `mwml` Storage bucket with `cover.jpg`, `donut.jpg`, and
`photoshoot.jpg`. Only these three image keys are accepted by the authenticated
image proxy. Missing/invalid memory configuration fails explicitly rather
than showing sample data. After setting variables, redeploy.

`api/mwml.js` serves the authenticated HTML shell, which loads the dedicated
`src/mwml-entry.tsx` build entry. The build manifest is included in the server
function so hashed script and stylesheet URLs stay current. No public
`mwml.html` is generated. Never put private content or assets in `public/`,
the frontend bundle, generated static pages, or a public repository. The function also
handles direct requests to `/api/mwml` with the same protection. This route
requires the Vercel runtime; `npm run dev` and `npm run preview` do not serve it.
Use a Vercel preview deployment to test the full protected page. Validate with
`npm run build` followed by `node --test scripts/mwml.test.mjs`.

## 404 page

Unknown routes show two draggable, autoplaying ArcGallery strips with artwork
from `public/mind/` and `public/beyond-case/`. The strips move in opposite
directions and have separate pause controls; reduced motion stops autoplay.

## Hero gallery media

The Qeleo and 7en links in the hero show project video previews on hover or
keyboard focus. Their media is shared with the Projects page through
`src/lib/project-media.ts`. Reduced motion and video errors show the poster.

The `galleryItems` array in `src/components/Hero.tsx` accepts image URLs and
`.mp4` URLs in the `image` field. MP4s play muted and loop while the gallery is
visible; the video button pauses or resumes them. Reduced motion keeps videos
still. With WebGL unavailable, videos use native controls.

## Experiments on mobile

Below 768px, `/experiments` uses a full-height, vertically snapping feed instead
of the desktop sphere. Images, GIFs, and videos share the existing experiments
array in `src/pages/Experiments.tsx`, with title and description overlays.
Swipe vertically (or use arrow/Page Up/Page Down keys while the feed is focused)
to browse endlessly in either direction. Only nearby media is mounted, and only
the current video plays, muted and looping. Videos pause when the tab is hidden.
The desktop sphere and its modal remain unchanged.

## About page theme

The About route always uses dark mode and hides the theme toggle. It does not
change the saved theme preference; other pages restore the user's chosen theme.

## Journey milestone photos

`src/components/TunnelTimeline.tsx` accepts a `milestones` prop containing
`JourneyItem` objects (`id`, `year`, `month`, `content`, and optional `photos`).
Items are sorted chronologically and each photo deck fans out as its milestone
enters the viewport while scrolling. Scrolling backward reverses the reveal.
The timeline and photo frames follow the site's light/dark theme tokens.
Phones and short/landscape screens use a vertical timeline with scroll reveals;
screens at least 768px wide and 700px tall use the horizontal tunnel.
Reduced-motion users get a static vertical timeline with every deck visible.

The TV stays centered in a viewport-sized sticky background while the foreground
timeline scrolls. `public/memory-overlay.png` sits between the TV and milestones,
pinned to the viewport bottom throughout the journey. These decorations are
scoped to the journey section, do not intercept scrolling or clicks, and move
offscreen when the section ends. Milestone text has theme-aware translucent
backing to remain readable over the artwork. Mobile and short-screen layouts
keep their vertical timeline; reduced-motion users keep static photo decks.
On mobile and short screens, the TV displays at full scale and event gaps use
`clamp(10rem, 28svh, 18rem)` for more breathing room; desktop sizing is unchanged.
Events float independently without connecting lines or dots, with wider
spacing and eased scroll reveals. Scroll velocity adds a bounded tilt/drift
that eases back to rest when scrolling stops. On mobile and short screens, the
first event starts at 80% of the viewport height, leaving the TV visible first
with the next chapter peeking up from the bottom. Reduced motion disables
the reveals and velocity effects.

Milestones with at least three photos show an **Insert** button on bundle hover
or keyboard focus (always visible on touch devices). The timeline previews only
the first three photos; insertion flies those cards into the TV one by one,
then plays every photo from that milestone in a four-second looping slideshow.
The reel has sepia film transport, sprocket holes, and the existing CRT/glitch
effects. Timeline cards return after insertion so another bundle can be selected.
The slideshow replaces the default videos; selecting a bundle again restarts it.
Reduced motion inserts immediately and shows the first photo without autoplay.

The TV plays native MP4/WebM videos from `src/assets/journey-videos/`,
with no YouTube embeds, titles, avatars, captions, or player controls. Playback
is muted at 2×, showing up to the first 30 source seconds (about 15 seconds of
playback) per file, with a 500ms crossfade. Two video elements preload the next
clip; the outgoing picture stays visible until the incoming frame is decoded
and its fade completes. The three supplied files repeat in filename order.

To add more videos, put `.mp4` or `.webm` files in that folder and rebuild.
They are discovered automatically; filenames are sorted lexicographically.
Use numbered filename prefixes if you want to control playlist order.
Change `CLIP_SECONDS`, `PLAYBACK_RATE`, or `CROSSFADE_MS` in
`src/components/JourneyVideoMontage.tsx` to adjust playback.
`public/tv.gif` overlays the montage with a curved screen cutout. Video stretches
to fill that opening, with RGB fringing, phosphor scanlines, animated grain,
a rolling tracking band, intermittent picture skew, and a CRT edge vignette.
The effects stay inside the screen and avoid rapid full-screen flashes.
The TV retains its aspect
ratio on phones and desktops. Reduced motion uses `public/tv-still.png` (the
GIF's first frame) and the original poster without loading video files.
`imageUrl` and `imageAlt` also supply the loading/error poster. Playback failures
display an explicit message; browser autoplay policies still apply.

Place your photos in `public/journey/` and use public URLs in the photo data:

```tsx
<TunnelTimeline milestones={[
  {
    id: "1993-birthday",
    year: "1993",
    month: "January", // Replace with your actual birth month.
    content: "The beginning of my story.",
    photos: [
      { src: "/journey/birthday-1.jpg", alt: "My first birthday photograph", caption: "The beginning" },
      { src: "/journey/birthday-2.jpg", alt: "A childhood family photograph", caption: "With family" },
    ],
  },
]} />
```

Add childhood, education, and first-job entries the same way, ideally with two
or three photos each. Omitted `photos` show labeled placeholder cards; `photos: []`
does the same. The existing career milestones remain the default until replaced.
The period label is derived from the milestone years unless explicitly provided.

## Writing blog posts

The blog is file-based and needs no CMS. To add a post, create a `.tsx` file in
`src/content/posts/` using `7en-ai.tsx` as an example. Export a `metadata` object
with a unique URL `slug`, `title`, `description`, `category`, and `readingTime`,
and default-export a React component containing the article. The post appears
automatically at `/blog/<slug>` and on `/blog` after the site is rebuilt and deployed.

Optionally add `date: "YYYY-MM-DD"` to `metadata` to order posts newest first;
undated posts appear after dated posts. Set `draft: true` to label an unfinished
post. Drafts are still publicly visible, so do not put private material in them.
Add `cover: "/path/to/image.jpg"` to use an image from `public/` for the post
and its social sharing preview. Builds generate separate HTML metadata for every
post using `https://pujanadhikary.com.np` as the site origin. Set the `SITE_URL`
environment variable at build time to use another origin. After deployment,
use the Facebook Sharing Debugger to refresh a previously cached preview.
Add approved images to `public/` and reference them from the article with
descriptive alt text. The 7en.ai article needs its design decisions and outcomes
verified and its anonymized screenshots added before removing the draft label.

## Project sharing previews

Edit `src/content/projects.ts` to update each project URL's title, description,
and sharing image. Builds generate HTML with Open Graph and Twitter metadata for
each project, using the same `SITE_URL` setting as blog posts. Redeploy after
changes and refresh cached previews using the sharing platform's debugger.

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

For Vercel, deploy the project root with `vercel.json`. Its SPA rewrite sends
direct route requests to `/`; with `cleanUrls` enabled, the destination must
not include `index.html`. Generated blog and project HTML retain their own metadata.

Alternatively, open [Lovable](https://lovable.dev/projects/8d2cc223-4cff-414c-9f98-e827e7ffcf8a) and click on Share -> Publish.

## I want to use a custom domain - is that possible?

We don't support custom domains (yet). If you want to deploy your project under your own domain then we recommend using Netlify. Visit our docs for more details: [Custom domains](https://docs.lovable.dev/tips-tricks/custom-domain/)
