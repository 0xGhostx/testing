# 💕 Valentine's Day Website

A romantic Valentine's Day website designed primarily for mobile phones with rear camera integration.

## Features

- 📷 **Rear Camera Background** - Opens the rear camera on mobile and uses the live feed as background
- 🎨 **Fallback Background** - Beautiful animated Valentine background for desktop or when camera is denied
- 🎬 **Cloudinary Video Player** - Streams a Valentine video from Cloudinary in landscape (16:9) with camera behind it
- 🔗 **URL Name Parameter** - Pre-fill the name via URL: `?name=Sarah`
- 💘 **The Question** - "Will you be my Valentine, [name]?" with YES / NO buttons
- 😄 **Persistent NO** - Clicking "no" re-prompts, and the YES button grows bigger each time!
- 🎆 **Celebration** - 15 seconds of fireworks, confetti, color papers, and hearts on YES

## Setup

### 1. Cloudinary Video Player (Current)

The site now uses a Cloudinary video player: 
```
https://player.cloudinary.com/embed/?cloud_name=djcpcbiyd&public_id=valentine_r8pjba
```

To use a different Cloudinary video:
1. Open `index.html`
2. Find the `<iframe id="cloudinaryPlayer"` section (around line 59)
3. Replace the `src` URL with your Cloudinary player embed URL

To get your Cloudinary embed URL:
- Go to your Cloudinary Dashboard
- Find your video
- Click "Get Embed Code"
- Copy the iframe src URL

Example:
```html
<iframe src="https://player.cloudinary.com/embed/?cloud_name=YOUR_CLOUD_NAME&public_id=YOUR_PUBLIC_ID" ...></iframe>
```

### 2. Serve the Website

**Using Python:**
```bash
python3 -m http.server 8000
```

**Using Node.js:**
```bash
npx serve .
```

Then open `http://localhost:8000` in your browser.

### 3. For Mobile Camera Access (HTTPS Required)

Camera access requires HTTPS on mobile. Options:

- **ngrok**: `ngrok http 8000` — gives you an HTTPS URL
- **GitHub Pages**: Push to a GitHub repo and enable Pages
- **Netlify/Vercel**: Drag and drop deploy

## How It Works

1. **Enter the name** of your Valentine (or use `?name=YourName` in URL)
2. **Camera activates** (rear camera on phone)
3. **Video plays** in landscape format with camera as background
4. **The question appears** — "Will you be my Valentine, [name]?"
5. **They click YES or no**:
   - **no** → funny message, YES button grows, no button shrinks
   - **YES** → 🎆 15 seconds of fireworks, confetti & celebration!

### Using URL Parameters

Share a personalized link with the name pre-filled:
```
http://localhost:8000?name=Sarah
https://yoursite.com?name=John
```

The name will be shown in the UI and used throughout the experience!

## File Structure

```
Valantine_Site/
├── index.html      # Main HTML page
├── styles.css      # All styles & animations
├── script.js       # Camera, video, question logic, celebrations
├── valentine.mp4   # (Optional) Your Valentine video
└── README.md       # This file
```

## Tips

- Works best on **mobile phones** (rear camera as background)
- On **desktop**, a beautiful animated Valentine background is shown
- The video container is **landscape (16:9)** for best viewing
- Replace `valentine.mp4` with your own romantic video!

---

Made with ❤️ for Valentine's Day 2026
