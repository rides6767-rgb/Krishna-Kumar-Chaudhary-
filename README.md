# Krishna Kumar Chaudhary Photography

A responsive, static photography portfolio website designed in a minimal black-and-cream editorial style.

## Preview locally
Open `index.html` in a browser. An internet connection is needed for Google Fonts and the temporary Unsplash demo photographs.

## Deploy to Vercel
1. Extract this ZIP file.
2. Go to https://vercel.com and sign in.
3. Choose **Add New → Project**.
4. Import a GitHub repository containing these files, or use Vercel's supported deployment workflow.
5. Framework preset: **Other**. Build command: leave blank. Output directory: `.`.
6. Deploy.

This is a plain HTML/CSS/JavaScript website. No build step or paid framework is required.

## Add your own photographs later
The temporary demo images are loaded from Unsplash. Replace the image URLs in `index.html` with your own image paths.

Recommended approach:
1. Create a folder named `images` beside `index.html`.
2. Add your photographs, for example `wedding-01.jpg`, `portrait-01.jpg`.
3. Replace a demo image URL with `images/wedding-01.jpg`.
4. Update its `alt` text and the `data-category` value (`wedding`, `portrait`, or `event`) as appropriate.
5. Commit and redeploy.

### Main image locations
- Hero image: first image inside `.hero-visual`
- Portfolio images: each `.gallery-item` image
- About portrait: image inside `.about-photo`

All current photographs are illustrative demo images, not the photographer's own work. Replace them before presenting the site as a record of your portfolio.

## Update your contact information
Search `index.html` for `9815355897` to update the WhatsApp number. Search for `Budhiganga-7, Madanpur` to update the address.

## Social links
The social section currently contains placeholder text. Add your Instagram or Facebook profile URL when ready.
