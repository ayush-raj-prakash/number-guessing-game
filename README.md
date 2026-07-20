# Guess The Perfect Number 🎯🔢
A fun and interactive number guessing game built with HTML, CSS, and JavaScript where you try to guess a secret number between 1 and 100 — with a live score that drops with every wrong guess!

## 🎮 How to Play
- The computer secretly picks a random number between **1 and 100**
- Enter your guess in the input box and click **Check Guess**
- The game tells you if the number is **Too Low** or **Too High**
- Keep guessing until you find the correct number!
- Your **score starts at 100** and decreases by 1 with every guess
- Click **Reset** (or **Play Again** after winning) to start a new game

## 📋 Features
- Random number generation between 1 and 100
- Live **guess counter** — tracks how many attempts you've made
- Live **score tracker** — Score = 100 minus number of guesses
- Instant feedback — Too Low 📉, Too High 📈, or Congratulations 🎉
- Input validation — alerts if the value is out of range or empty
- Input and button auto-disable on winning to prevent extra guesses
- Reset button reloads the game with a fresh secret number
- Gradient purple-pink background with clean white card UI

## 🚀 How to Run

1. Clone the repository
```bash
git clone https://github.com/ayush-raj-prakash/guess-the-perfect-number.git
```

2. Navigate into the project folder
```bash
cd guess-the-perfect-number
```

3. Open the game in your browser
```bash
open index.html
```

> No installation or dependencies needed — runs directly in any browser!

## 📁 Project Structure
guess-the-perfect-number/ <br>
│ <br>
├── index.html        # Game structure & layout <br>
├── style.css         # Styling & gradient design <br>
└── app.js            # Game logic & event handling <br>

## 🛠️ Technologies Used
- HTML5
- CSS3 — Flexbox layout, linear gradient background, border-radius
- JavaScript (Vanilla) — DOM manipulation, event listeners, Math.random()

## 🧠 Game Logic Overview
- `Math.floor(Math.random() * 100) + 1` — generates the secret number on page load
- `checkBtn` click — validates input, increments guess count, recalculates score, and compares user guess to secret number
- `resetBtn` click — calls `location.reload()` to restart the game fresh
- Score formula: **Score = 100 − Number of Guesses**

## 📌 Future Improvements
- [ ] Add difficulty levels (Easy: 1-50, Medium: 1-100, Hard: 1-500)
- [ ] Add a high score tracker saved to localStorage
- [ ] Show a hint after 5 wrong guesses
- [ ] Add animations on win / lose
- [ ] Add a maximum attempts limit for a challenge mode

## 👨‍💻 Developer
**Ayush Raj Prakash**
GitHub: [@ayush-raj-prakash](https://github.com/ayush-raj-prakash)
