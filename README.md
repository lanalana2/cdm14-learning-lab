# CDM14 Digital Permitting Learning Lab

A modern, interactive presentation system for the CDM14 Digital Permitting Learning Lab session (December 8, 2026).

Built with React + Vite + Tailwind CSS, deployed as a Cloudflare Worker with static assets (deploy command: npx wrangler deploy).

## Project Structure

```
cdm14-learning-lab/
├── src/
│   ├── components/        # Reusable React components
│   ├── pages/            # Page components for each slide
│   ├── store/            # Zustand state management
│   ├── styles/           # CSS files
│   ├── App.jsx           # Main app component
│   └── main.jsx          # React entry point
├── index.html            # HTML entry point
├── package.json          # Dependencies
├── vite.config.js        # Vite configuration
├── tailwind.config.js    # Tailwind CSS config
└── wrangler.toml         # Cloudflare configuration
```

## Deployment to Cloudflare Pages

### Step 1: Push to GitHub

1. Create a new repository on GitHub (private or public)
2. In your local terminal:

```bash
git remote add origin https://github.com/YOUR_USERNAME/cdm14-learning-lab.git
git branch -M main
git push -u origin main
```

### Step 2: Connect to Cloudflare Pages

1. Log into [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Go to **Pages** (left sidebar)
3. Click **Create a project** > **Connect to Git**
4. Select your GitHub account and repository `cdm14-learning-lab`
5. Click **Begin setup**

### Step 3: Configure Build Settings

- **Framework preset**: None (we'll use Vite)
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Environment variables**: None needed for free tier

### Step 4: Deploy

1. Click **Save and Deploy**
2. Cloudflare will build and deploy your site automatically
3. Your site will be live at: `https://cdm14-learning-lab.pages.dev`

## Usage

### Moderator View

Open in browser: `https://cdm14-learning-lab.pages.dev/?mode=moderator`

- Click **Next** to advance slides
- Click **Previous** to go back
- All participant browsers sync in real-time

### Participant View

Open in browser: `https://cdm14-learning-lab.pages.dev`

- View syncs automatically with moderator
- Cannot navigate independently
- All Whova and resource links work

## Customization

### Update Slide Content

1. Edit pages in `src/pages/`
2. Add speaker photos in `public/`
3. Add presentation URLs
4. Commit and push to GitHub
5. Cloudflare auto-rebuilds and deploys

### Update Colors

Edit `tailwind.config.js` colors section:

```js
colors: {
  cdm: {
    purple: '#6B4B8C',
    orange: '#FF6B35',
    teal: '#00A8CC',
    green: '#2D7A3E'
  }
}
```

### Add More Slides

1. Create new page component in `src/pages/`
2. Import in `src/App.jsx`
3. Add to `pageOrder` array in `NavigationButtons.jsx`

## Testing Before December 8

1. Open `https://cdm14-learning-lab.pages.dev/?mode=moderator` on moderator device
2. Open `https://cdm14-learning-lab.pages.dev` on participant devices
3. Click **Next** on moderator - all participant screens should sync
4. Test all links (Whova, resources, presentations)

## Troubleshooting

**Site not updating after push?**
- Cloudflare Pages auto-rebuilds. Wait 2-3 minutes after pushing.
- Check build logs in Cloudflare Dashboard > Pages > Deployments

**Links not working?**
- Ensure full URLs for external links (not relative paths)
- Test on actual deployed site, not local preview

**Sync issues?**
- WebSocket sync requires HTTPS (Cloudflare Pages uses HTTPS automatically)
- Clear browser cache if navigation buttons don't respond

## Support

Questions before December 8? This project follows the same Cloudflare Pages workflow as the RCC Exercise Site.
