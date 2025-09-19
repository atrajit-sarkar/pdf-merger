# 🚀 Futuristic PDF Merger

A beautiful, modern PDF merger website with a cyberpunk-inspired design. Combine multiple PDF files with an intuitive drag-and-drop interface.

![PDF Merger Preview](https://img.shields.io/badge/Status-Ready-brightgreen)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Compatible-blue)
![No Backend Required](https://img.shields.io/badge/Backend-None%20Required-orange)

## ✨ Features

- 🎯 **Drag & Drop Interface** - Simply drag PDF files into the upload area
- 📱 **Fully Responsive** - Works perfectly on desktop, tablet, and mobile
- 🎨 **Futuristic Design** - Cyberpunk-inspired UI with neon accents and animations
- ⚡ **Client-Side Processing** - No server required, all processing happens in your browser
- 🔄 **File Reordering** - Drag files to reorder them before merging
- 📊 **Progress Tracking** - Visual progress indicator during merge operations
- 🌐 **GitHub Pages Ready** - Deploy directly to GitHub Pages with zero configuration

## 🚀 Quick Start

### Option 1: GitHub Pages (Recommended)

1. Fork this repository
2. Go to Settings → Pages
3. Select "Deploy from a branch" and choose `main` branch
4. Your PDF merger will be available at `https://yourusername.github.io/pdf-merger`

### Option 2: Local Development

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/pdf-merger.git
   cd pdf-merger
   ```

2. Open `index.html` in your browser or serve it with a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using PHP
   php -S localhost:8000
   ```

3. Navigate to `http://localhost:8000`

## 🛠️ How to Use

1. **Upload Files**: 
   - Drag and drop PDF files into the upload area, or
   - Click "Select Files" to browse and choose PDFs

2. **Reorder Files**: 
   - Use the up/down arrows to reorder files, or
   - Drag and drop files to rearrange them

3. **Merge PDFs**: 
   - Click "Merge PDFs" to combine all files
   - The merged PDF will automatically download

4. **Start Over**: 
   - Click "Clear All" to remove all files and start fresh

## 🎨 Design Features

- **Glass Morphism Effects** - Translucent elements with backdrop blur
- **Neon Glow Animations** - Cyberpunk-inspired lighting effects
- **Gradient Backgrounds** - Dynamic color transitions
- **Particle System** - Animated floating particles
- **Grid Overlay** - Moving grid pattern for futuristic feel
- **Smooth Transitions** - Fluid animations throughout the interface

## 🔧 Technical Details

### Dependencies
- **PDF-lib** - Client-side PDF manipulation library (loaded via CDN)
- **Google Fonts** - Orbitron and Exo 2 font families

### Browser Compatibility
- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+

### File Processing
- **Client-Side Only** - All PDF processing happens in the browser
- **No Upload Limits** - Limited only by browser memory
- **Privacy First** - Files never leave your device

## 📁 Project Structure

```
pdf-merger/
├── index.html          # Main HTML file
├── styles.css          # Futuristic CSS styling
├── script.js           # PDF merger functionality
├── README.md           # This file
└── blueprint.md        # Original project blueprint
```

## 🎮 Keyboard Shortcuts

- `Ctrl/Cmd + O` - Open file browser
- `Escape` - Clear all files

## 🌟 Customization

### Colors
Edit the CSS custom properties in `styles.css`:
```css
:root {
    --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    --accent-color: #00ffff;
    --bg-dark: #0a0a0a;
    /* ... more variables */
}
```

### Animations
Modify animation durations and easing functions:
```css
:root {
    --transition-fast: 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    --transition-smooth: 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}
```

## 🚀 Deployment

### GitHub Pages
1. Push your code to a GitHub repository
2. Enable GitHub Pages in repository settings
3. Your site will be live at `https://yourusername.github.io/repository-name`

### Other Static Hosts
This project works with any static hosting service:
- Netlify
- Vercel
- Surge.sh
- Firebase Hosting

## 🔒 Privacy & Security

- **No Data Collection** - We don't collect any user data
- **Local Processing** - All PDF operations happen in your browser
- **No Server Required** - Files are never uploaded to any server
- **Open Source** - Full transparency with open source code

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🎯 Roadmap

- [ ] Add PDF password protection support
- [ ] Implement page range selection
- [ ] Add PDF compression options
- [ ] Support for other document formats
- [ ] Batch processing capabilities
- [ ] Dark/Light theme toggle

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](../../issues) page
2. Create a new issue with detailed information
3. Include browser version and error messages

## 🌟 Show Your Support

Give a ⭐️ if this project helped you!

---

<div align="center">
Made with ❤️ and futuristic vibes
</div>