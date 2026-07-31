 HEAD
# PomodoroFlipClock ⏱️

A beautiful, minimalist Pomodoro timer with an aesthetic flip clock design, integrated lofi music streams, and ambient sounds. Built for focused work sessions and deep productivity.

![PomodoroFlipClock](https://img.shields.io/badge/Status-Live-success)
![React](https://img.shields.io/badge/React-18.2.0-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

### 🎯 Productivity Tools
- **Customizable Pomodoro Timer** - Adjust work (25 min), short break (5 min), and long break (15 min) durations
- **Focus Mode** - Distraction-free fullscreen timer view
- **Live Clock** - Real-time clock with timezone switching (Local/India IST)
- **World Clock** - View current time across 8 major cities worldwide

### 🎨 Design
- **Minimalist Aesthetic** - Clean black and white split-flap flip clock design
- **Large Card Display** - Easy-to-read numbers with smooth animations
- **Responsive** - Optimized for desktop, tablet, and mobile devices
- **Dark Theme** - Eye-friendly dark interface perfect for extended use

### 🎵 Audio Experience
- **YouTube Lofi Music** - 4 curated 24/7 lofi hip hop radio streams
  - Lofi Hip Hop Radio
  - Chill Jazz Beats
  - Relaxing Study Music
  - Japanese Lofi
- **Ambient Sounds** - 5 calming ambient sound streams
  - Rain Sound 🌧️
  - Library Ambiance 📚
  - Japanese Garden 🎋
  - Coffee Shop ☕
  - Ocean Waves 🌊

### 🌐 PWA Ready
- Install on any device (desktop, mobile, tablet)
- Works offline with service worker caching
- Standalone app experience
- Fast loading and performance

## 🚀 Live Demo

**[Visit PomodoroFlipClock →](https://pomodoroflipclock.web.app)**

## 🛠️ Tech Stack

- **Frontend Framework:** React 18.2
- **Build Tool:** Vite 4.4
- **Styling:** Pure CSS (no frameworks)
- **Icons:** Lucide React
- **Hosting:** Firebase Hosting
- **PWA:** Service Workers + Web Manifest

## 🏃 Quick Start

### Prerequisites
- Node.js 16+ and npm installed
- Firebase CLI (for deployment)

### Installation

```bash
# Clone the repository
git clone https://github.com/vatsalkoriya/pomodoroflipclock.git

# Navigate to project directory
cd pomodoroflipclock

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
# Create optimized production build
npm run build

# Preview production build locally
npm run preview
```

## 🔧 Configuration

### Timer Settings
Customize timer durations through the Settings panel (⚙️ icon in header):
- Pomodoro: 1-120 minutes (default: 25 min)
- Short Break: 1-120 minutes (default: 5 min)
- Long Break: 1-120 minutes (default: 15 min)

### Timezone Selection
Switch between Local Time and India Standard Time (IST) in Live Clock mode.

## 📦 Project Structure

```
pomodoroflipclock/
├── public/
│   ├── audio/              # Audio file placeholders
│   ├── icons/              # PWA icons
│   └── google5a954939909bdfc9.html  # Google verification
├── src/
│   ├── components/
│   │   ├── FlipClock.jsx       # Main flip clock component
│   │   ├── FlipClock.css
│   │   ├── Sidebar.jsx         # Music & sounds sidebar
│   │   ├── Sidebar.css
│   │   ├── WorldClock.jsx      # World clock view
│   │   ├── WorldClock.css
│   │   ├── TimezoneSelector.jsx # Timezone picker
│   │   ├── TimezoneSelector.css
│   │   ├── TimerSettings.jsx   # Timer customization
│   │   └── TimerSettings.css
│   ├── App.jsx             # Main app component
│   ├── App.css
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles
├── firebase.json           # Firebase configuration
├── .firebaserc            # Firebase project
├── vite.config.js         # Vite configuration
└── package.json
```

## 🌍 Deployment

### Firebase Hosting

```bash
# Login to Firebase
firebase login

# Initialize Firebase (first time only)
firebase init

# Build and deploy
npm run build
firebase deploy
```

Your app will be live at: `https://your-project-id.web.app`

### Other Platforms

The app can be deployed to any static hosting service:
- **Vercel:** Connect GitHub repo and auto-deploy
- **Netlify:** Drag & drop `dist` folder or connect Git
- **GitHub Pages:** Use `gh-pages` branch from `dist` folder

## 🎯 Usage Guide

### Timer Modes
1. **Pomodoro** - Standard 25-minute work session
2. **Short Break** - 5-minute rest period
3. **Long Break** - 15-minute extended break
4. **Live Clock** - Real-time clock display

### Controls
- **Play/Pause** - Start or pause the timer
- **Reset** - Reset to initial duration
- **Settings** - Customize timer durations
- **Focus Mode** - Fullscreen immersive view
- **World Clock** - View multiple timezones

### Music & Sounds
1. Open sidebar (☰ menu icon)
2. Navigate to Music or Sounds tab
3. Click any track to play
4. YouTube player appears with full controls
5. Click X to stop playback

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Ideas for Contributions
- [ ] Add more lofi music streams
- [ ] Implement pomodoro session tracking
- [ ] Add statistics and productivity analytics
- [ ] Create more timezone options
- [ ] Add notification sounds customization
- [ ] Dark/light theme toggle
- [ ] Export session data

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Developer

**Vatsal Koriya**  
Full Stack Developer passionate about creating beautiful, functional web experiences.

- GitHub: [@vatsalkoriya](https://github.com/vatsalkoriya)
- Twitter: [@vatsalkoriya](https://twitter.com/vatsalkoriya)
- LinkedIn: [vatsalkoriya](https://linkedin.com/in/vatsalkoriya)

## 🙏 Acknowledgments

- Inspired by the Pomodoro Technique by Francesco Cirillo
- Lofi music streams provided by various YouTube creators
- Icons by [Lucide](https://lucide.dev/)
- Built with React and hosted on Firebase

## 📧 Contact & Support

Found a bug? Have a feature request? Open an issue on GitHub!

---

<div align="center">

**If you find this project useful, please give it a ⭐ on GitHub!**

Made with ❤️ by [Vatsal Koriya](https://github.com/vatsalkoriya)

[Live Demo](https://pomodoroflipclock.web.app) • [Report Bug](https://github.com/vatsalkoriya/pomodoroflipclock/issues) • [Request Feature](https://github.com/vatsalkoriya/pomodoroflipclock/issues)

</div>

# pomodoro-clock
 a4224369673797dd69f98a54dba45dfe8837ec30
