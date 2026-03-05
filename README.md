# PDF Margin Modifier

A lightweight, frontend-only web tool for adding margins to PDF files. 100% online with no server required - your PDFs are processed entirely in your browser.

## Features

✨ **100% Client-Side Processing**
- No server, no backend required
- Your PDF files never leave your computer
- Privacy-first approach

🎨 **Easy to Use**
- Drag-and-drop PDF upload interface
- File selection button
- Clean, modern, responsive UI

📄 **Flexible Margin Control**
- Optional margin inputs for top, right, bottom, and left
- Input values in millimeters (mm)
- Automatically applied to all pages in multi-page PDFs

🚀 **Super Easy Deployment**
- Single HTML file - works everywhere
- Zero dependencies (except browser support)
- Deploy to any static host

## Quick Start

### Option 1: GitHub Pages (Recommended - FREE)

1. **Clone or fork the repository**
2. **Rename** `index.html` to keep it as `index.html` in the root
3. **Push to GitHub**
4. **Enable GitHub Pages** in repository settings (Settings → Pages → Deploy from main branch)
5. **Access** at `https://yourusername.github.io/pdf-margin`

### Option 2: Deploy Anywhere

Just need the `index.html` file - copy it to any web server:

**Nginx**
```bash
# Copy index.html to your server
scp index.html user@server:/var/www/html/pdf-margin/
```

**Apache**
```bash
# Place in your web root
cp index.html /var/www/html/pdf-margin/
```

**S3 Static Website**
```bash
aws s3 cp index.html s3://your-bucket/index.html
```

**Netlify**
```bash
# Drag and drop index.html to Netlify
# Or use CLI: netlify deploy --prod --dir=.
```

**Vercel**
```bash
# Create vercel.json
vercel deploy
```

**Local File**
```bash
# Just open the file in your browser
open index.html
# or
firefox index.html
```

## Usage

1. **Open** the application in your web browser
2. **Upload a PDF** by either:
   - Dragging and dropping the PDF onto the drop zone
   - Clicking "Select PDF File" button
3. **Enter margin values** (optional, in millimeters):
   - **Top Margin**: Distance from top of page
   - **Right Margin**: Distance from right of page
   - **Bottom Margin**: Distance from bottom of page
   - **Left Margin**: Distance from left of page
4. **Click "Modify"** to process the PDF
5. **Download** the modified PDF (automatic)

## Examples

### Add 2cm margins all around:
- Top: 20 mm
- Right: 20 mm
- Bottom: 20 mm
- Left: 20 mm

### Add 1cm top/bottom and 1.5cm left/right:
- Top: 10 mm
- Right: 15 mm
- Bottom: 10 mm
- Left: 15 mm

## Technical Details

- **Frontend Library**: pdf-lib (loaded via CDN)
- **Browser Compatibility**: Chrome, Firefox, Safari, Edge (any modern browser)
- **Processing**: 100% in-browser, no data transmission
- **File Size Support**: Up to browser memory limit (~100MB+ for most browsers)

## Privacy & Security

✅ **Your files are never uploaded**
- All processing happens locally in your browser
- No server access to your PDFs
- No tracking or analytics
- No cookies required

## Deployment Checklist

- [x] Single file (`index.html`)
- [x] No build process required
- [x] No dependencies to install
- [x] No database needed
- [x] No environment variables
- [x] Works offline (add to manifest for PWA)

## Browser Support

| Browser | Support |
|---------|---------|
| Chrome | ✅ Yes |
| Firefox | ✅ Yes |
| Safari | ✅ Yes |
| Edge | ✅ Yes |
| Opera | ✅ Yes |
| iOS Safari | ✅ Yes |
| Chrome Android | ✅ Yes |

## Troubleshooting

### Application not loading
- Check internet connection (CDN for pdf-lib needs to load)
- Try a different browser
- Clear browser cache: Ctrl+Shift+Delete (Windows) or Cmd+Shift+Delete (Mac)

### PDF processing fails
- Ensure PDF is not corrupted
- Try with a smaller PDF first
- Check browser console for errors (F12)

### Download not starting
- Check browser download settings
- Try a different browser
- Check available disk space

### Browser tab crashes
- Your PDF might be too large for available memory
- Try processing on a computer with more RAM
- Reduce PDF size using another tool first

## Project Structure

```
pdf-margin/
└── index.html         # Complete application (single file!)
```

That's it! Just one file needed.

## Advanced Usage: Make it a PWA

Add this PWA support to your `index.html` to make it work offline:

```html
<!-- Add to <head> -->
<link rel="manifest" href="manifest.json">
<meta name="theme-color" content="#667eea">
```

```json
<!-- manifest.json -->
{
  "name": "PDF Margin Modifier",
  "short_name": "PDF Margins",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#667eea",
  "orientation": "portrait-or-landscape",
  "icons": [
    {
      "src": "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 192 192'><rect fill='%23667eea' width='192' height='192'/><text x='50%' y='50%' font-size='100' fill='white' text-anchor='middle' dy='.3em'>📄</text></svg>",
      "sizes": "192x192",
      "type": "image/svg+xml",
      "purpose": "any"
    }
  ]
}
```

Then install it on your device like a native app!

## Performance

- **Instant load**: No backend server, just static file
- **Fast processing**: Processes locally in browser
- **No latency**: No network roundtrip
- **Bandwidth efficient**: Only download/upload your PDF

## License

MIT

## Support

For issues or questions:
1. Check your browser console (F12 → Console tab)
2. Try a different browser
3. Ensure you have a stable internet connection

---

**Completely open source, privacy-first, zero dependencies. 📄✨**

Happy PDF editing!
