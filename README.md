# Sania — Birthday Website

A responsive, single-page birthday surprise with four sections, animated CSS cake/gift artwork, a decorative no-photo memories section, the supplied dua, and a surprise modal.

## Run on your computer

1. Extract `sania-birthday-website.zip`.
2. Open the extracted `sania-birthday-website` folder.
3. Double-click `index.html`.

It should open in your browser. No Node.js, npm, or installation is required.

For a better local development experience, open the folder in VS Code and use the **Live Server** extension, then right-click `index.html` → **Open with Live Server**.

## Deploy to Vercel

### Easiest method (Vercel website)
1. Extract the ZIP.
2. Open https://vercel.com and sign in.
3. Choose **Add New → Project**.
4. Import a GitHub repository containing these files, or use Vercel CLI as described below.
5. If prompted for settings, choose **Other** / static site, leave Build Command and Output Directory empty, and deploy.

### Vercel CLI
Install Node.js first, then open a terminal in this folder and run:

```bash
npx vercel
```

Follow the prompts. For production deployment, run:

```bash
npx vercel --prod
```

No build command is needed because this is a static HTML/CSS/JS site.

## Personalization

- Edit the title and wording in `index.html`.
- Change colors and layout in `styles.css`.
- Change menu/modal interactions in `script.js`.

The memories area intentionally uses illustrated quote cards instead of personal photos.
