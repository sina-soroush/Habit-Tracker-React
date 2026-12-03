# 🎯 Habit Tracker

A beautiful and intuitive habit tracking application built with React and Vite. Track your daily habits, visualize your progress, and build consistent routines with an elegant neumorphic design.

![Habit Tracker](https://img.shields.io/badge/React-19.2.0-blue)
![Vite](https://img.shields.io/badge/Vite-Rolldown-646CFF)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

- 📱 **Mobile-first & touch friendly** - Bottom tab bar, large tap targets, bottom-sheet forms and swipe gestures
- ✅ **One-tap check-off** - Mark today done, or tap any of the last 7 days to fill in a day you missed
- 📅 **Interactive Calendar** - Tap any past day to see and edit what you completed; swipe between months
- 🔥 **Streak Counter** - Monitor your current and best streaks
- 📈 **Analytics Dashboard** - Weekly trend, 30-day completion rates and performance metrics
- ↩️ **Undo** - Deleted a habit by mistake? Undo it from the snackbar
- 🌙 **Dark mode** - Follows your system setting, or switch it yourself with the sun/moon button (your choice is remembered)
- 📲 **Installable** - Add it to your home screen and it opens full-screen like a native app
- 🧪 **Sample data on first visit** - Five example habits with two months of history, so every view has something to show; one tap on "Start fresh" clears them
- 💾 **Local Storage** - All data saved locally in your browser
- 🎯 **Beautiful UI** - Neumorphic design with smooth animations throughout (turned off automatically if your system asks for reduced motion)

## 🔗 Preview

You can view the live version of this project here:  
👉 https://habit-tracker-react-azure.vercel.app/

<img width="1920" height="1080" alt="Habit Tracker: Habits, Calendar, Statistics and Charts views" src="docs/preview.png" />

## 🚀 Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+ (required by Vite 7)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/sina-soroush/Habit-Tracker-React.git
cd Habit-Tracker-React
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🛠️ Built With

- **React** - UI library
- **Vite** - Build tool and dev server
- **Chart.js** - Data visualization
- **date-fns** - Date utility library
- **React-chartjs-2** - React wrapper for Chart.js

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Features in Detail

### Habit Management
- Create custom habits with unique colors
- Mark habits as complete/incomplete for today or any of the last 7 days
- Delete habits you no longer need, with undo

### Progress Visualization
- **Today** - Your completion percentage and what's still left to do
- **Last 7 Days** - Line chart of habits completed per day, with a table view
- **30-day Completion** - Every habit's completion rate, ranked

### Statistics
- **Overview** - Total habits, done today, today's progress and 30-day average, shown in one row on larger screens
- **Most consistent habit** - The habit with the best 30-day completion rate, highlighted
- **Habit details** - For every habit: current streak, best streak, total days completed and a 30-day completion bar, laid out in a grid that fills wide screens

### Calendar View
- Monthly calendar; each day is shaded by how much you completed
- Color-coded dots for the habits done that day
- Tap a day to check habits off for it; swipe or use the arrows to change month

## 📱 Mobile & Accessibility

The app is designed for phones first and scales up to tablets and desktops:
- Bottom tab bar within thumb reach on phones, the floating pill bar on larger screens
- Every control is at least 44×44px, with press feedback and haptics on supported phones
- Safe-area aware (notches and home indicators), no zoom-on-focus on iOS
- Text meets WCAG AA contrast in light and dark mode; full keyboard and screen-reader support
- Respects "reduce motion" settings

## 💾 Data Storage

All habit data is stored locally in your browser using LocalStorage. Your data never leaves your device, ensuring complete privacy.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👤 Author

**Sina Soroush**

- GitHub: [@sina-soroush](https://github.com/sina-soroush)
- Building modern web applications with React, Node.js, and exploring new technologies

## 🙏 Acknowledgments

- Inspired by modern habit tracking applications
- Neumorphic design principles
- React and Vite communities
