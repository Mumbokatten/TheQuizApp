# TheQuizApp 🧠

A beautiful, modern quiz application built with React Native and Expo that works on iOS, Android, and Web.

## Features ✨

- **20+ Quiz Categories** - From General Knowledge to Science, History, Geography, and more
- **5 Game Modes** - Classic, Quick Play, Survival, Time Attack, and Daily Challenge
- **Beautiful UI** - Modern dark mode design with smooth animations and gradients
- **Real-time Timer** - Visual progress bar that changes color as time runs out
- **Achievements System** - 40+ achievements to unlock
- **Leaderboards** - Compete with other players
- **Coin Economy** - Earn coins for correct answers
- **User Profiles** - Track your stats, level, and progress
- **Dark/Light Theme** - Toggle between themes
- **Cross-Platform** - Works on iOS, Android, and Web browsers

## Screenshots 📸

- Beautiful gradient login screen with animations
- Home screen with colorful stat cards
- Quiz gameplay with visual timer bar
- Achievement tracking system
- Leaderboard competition

## Tech Stack 🛠️

- **React Native** - Cross-platform mobile framework
- **Expo** - Development platform
- **React Navigation** - Navigation library
- **Expo Linear Gradient** - Beautiful gradients
- **AsyncStorage** - Local data persistence
- **Context API** - State management

## Getting Started 🚀

### Prerequisites

- Node.js (v14 or newer)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app on your phone (for mobile testing)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Mumbokatten/TheQuizApp.git
cd TheQuizApp
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Run on your device:
- **Web**: Press `w` or open http://localhost:8081
- **iOS/Android**: Scan the QR code with Expo Go app
- **iOS Simulator**: Press `i` (Mac only)
- **Android Emulator**: Press `a`

## Building for Production 📦

### Web
```bash
expo build:web
```

### iOS
```bash
expo build:ios
```

### Android
```bash
expo build:android
```

## Features in Detail 🎮

### Quiz Modes
- **Classic** - Answer 10, 20, or 30 questions from selected category
- **Quick Play** - Random 10 questions from all categories
- **Survival** - Keep going until 3 wrong answers
- **Time Attack** - Answer as many as possible in 2 minutes
- **Daily Challenge** - New set of 15 questions every day

### Categories
Free categories include:
- General Knowledge
- Science & Nature
- History
- Geography
- Sports
- Movies & TV
- Music
- Food & Drink
- Technology
- Animals
- Art & Literature
- Space & Astronomy
- Mythology
- Video Games
- Mathematics
- Politics
- Fashion & Style
- Business & Finance
- Health & Medicine
- Language & Words

### Premium Themed Quizzes
- Marvel Universe
- Harry Potter
- Star Wars
- Disney Magic
- 90s Nostalgia

## Project Structure 📁

```
TheQuizApp/
├── src/
│   ├── screens/          # App screens
│   ├── context/          # Context providers
│   ├── constants/        # Categories, achievements
│   ├── data/            # Question database
│   └── components/       # Reusable components
├── assets/              # Images and assets
├── App.js              # Main app entry
└── package.json        # Dependencies
```

## Contributing 🤝

Contributions are welcome! Please feel free to submit a Pull Request.

## License 📄

This project is licensed under the MIT License.

## Author 👨‍💻

Created with ❤️ by Mumbokatten

## Acknowledgments 🙏

- React Native community
- Expo team
- All contributors and testers