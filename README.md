# 🧮 Multi-Calculator App

A modern, unified web application featuring four different calculators with a beautiful, responsive design and dark/light mode support.

![Multi-Calculator App](https://img.shields.io/badge/Status-Complete-success)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## ✨ Features

### 🎨 Modern UI/UX
- **Glassmorphism Design**: Beautiful frosted glass effects throughout the app
- **Dark/Light Mode**: Seamless theme switching with localStorage persistence
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile devices
- **Smooth Animations**: Elegant transitions and hover effects
- **Gradient Backgrounds**: Animated gradient backgrounds for both themes

### 🧮 Four Powerful Calculators

1. **Standard Calculator**
   - Basic arithmetic operations (+, -, ×, ÷)
   - Parentheses support
   - Clear and backspace functions
   - Large, screen-like display
   - Visual button hierarchy with distinct colors

2. **Age Calculator**
   - Calculate your exact age from date of birth
   - Beautiful date input field
   - Animated result card with fade-in effect
   - Proper grammar handling (year vs years)

3. **BMI Calculator**
   - Calculate Body Mass Index from height and weight
   - Color-coded weight condition indicators
   - Real-time BMI calculation
   - Clear visual feedback

4. **Decimal to Binary Converter**
   - Convert decimal numbers to binary
   - Large, highlighted result display
   - Input validation
   - Monospace font for binary output

### 🚀 User Experience
- **Single Page Application**: No page reloads, smooth navigation
- **Dashboard Interface**: Easy calculator selection with card-based layout
- **Auto-Reset**: Calculators reset when switching or returning to dashboard
- **Keyboard Support**: Enter key works in all calculators
- **Accessibility**: Clean, readable code with proper semantic HTML

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: 
  - Flexbox & Grid Layout
  - CSS Animations & Transitions
  - Backdrop Filters (Glassmorphism)
  - CSS Gradients
  - Media Queries (Responsive Design)
- **JavaScript (ES6+)**:
  - DOM Manipulation
  - Event Handling
  - LocalStorage API
  - Arrow Functions
  - Template Literals

## 📁 Project Structure

```
calculator/
├── index.html          # Main HTML file (single page)
├── style.css           # Unified stylesheet
├── script.js           # All calculator logic
└── README.md           # This file
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server or build tools required!

### Installation

1. **Clone or Download** the repository
   ```bash
   git clone <repository-url>
   cd calculator
   ```

2. **Open the Application**
   - Simply open `index.html` in your web browser
   - Or use a local server:
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js (http-server)
     npx http-server
     
     # Using PHP
     php -S localhost:8000
     ```

3. **Access the App**
   - Navigate to `http://localhost:8000` (if using a server)
   - Or double-click `index.html` to open directly

## 📖 Usage Guide

### Navigation

1. **Dashboard View**
   - You'll see four calculator cards
   - Click any card to open that calculator

2. **Using a Calculator**
   - Enter your values
   - Click the calculate/convert button
   - View your results

3. **Returning to Dashboard**
   - Click the "← Back to Dashboard" button
   - All calculator states will be reset

4. **Theme Toggle**
   - Click the moon/sun icon in the header
   - Your preference is saved automatically

### Calculator-Specific Instructions

#### Standard Calculator
- Click number buttons to enter digits
- Use operator buttons (+, -, ×, ÷) for calculations
- Press "C" to clear
- Press "←" for backspace
- Press "=" to calculate

#### Age Calculator
- Select your date of birth using the date picker
- Click "Calculate Age" button
- View your age in the result card

#### BMI Calculator
- Enter your height in centimeters
- Enter your weight in kilograms
- Click "Compute BMI"
- View your BMI and weight condition

#### Decimal to Binary Converter
- Enter a positive decimal number
- Click "Convert to Binary"
- View the binary equivalent

## 🎨 Design Features

### Color Scheme
- **Light Mode**: Purple/blue gradients with soft pastels
- **Dark Mode**: Deep purple/blue gradients with neon accents

### Typography
- Primary Font: Segoe UI, Tahoma, Geneva, Verdana, sans-serif
- Monospace: Courier New (for binary results)

### Animations
- Smooth page transitions
- Hover effects on buttons and cards
- Fade-in animations for results
- Ripple effects on button clicks

## 📱 Responsive Design

The app is fully responsive and optimized for:
- **Desktop**: Full feature set with optimal spacing
- **Tablet**: Adjusted layouts and touch-friendly buttons
- **Mobile**: Single column layout, larger touch targets

## 🔧 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Opera (latest)

## 📝 Code Quality

- **Clean Code**: Well-commented, beginner-friendly JavaScript
- **No Frameworks**: Pure HTML, CSS, and JavaScript
- **Semantic HTML**: Proper use of HTML5 elements
- **Modular Structure**: Organized code sections
- **Error Handling**: Input validation and error messages

## 🎯 Key Features Explained

### Glassmorphism
The app uses modern CSS backdrop filters to create a frosted glass effect, giving it a premium, modern look.

### Auto-Reset Functionality
When you switch calculators or return to the dashboard, all previous calculations are automatically cleared, ensuring a fresh start every time.

### Theme Persistence
Your dark/light mode preference is saved in the browser's localStorage, so it persists across page refreshes.

### Single Page Architecture
All calculators are on one page, using JavaScript to show/hide sections dynamically. This provides a seamless, app-like experience.

## 🚧 Future Enhancements

Potential improvements for future versions:
- [ ] History of calculations
- [ ] More calculator types (Scientific, Currency Converter, etc.)
- [ ] Export results functionality
- [ ] Sound effects for button clicks
- [ ] Keyboard shortcuts
- [ ] Unit conversion features

## 📄 License

This project is open source and available for educational purposes.

## 👨‍💻 Development

### Code Structure
- **HTML**: Single page with all calculator sections
- **CSS**: Organized by sections (header, dashboard, calculators, responsive)
- **JavaScript**: Modular functions for each calculator

### Key Functions
- `resetAllCalculators()`: Resets all calculator states
- `calculateAge()`: Age calculation logic
- `calculateBMI()`: BMI calculation logic
- `convertToBinary()`: Decimal to binary conversion
- Theme toggle and navigation handlers

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Contact

For questions or suggestions, please open an issue in the repository.

---

**Made with ❤️ using HTML, CSS, and JavaScript**

*Last Updated: 2024*

