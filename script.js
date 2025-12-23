// ============================================
// NAVIGATION AND UI CONTROL
// ============================================
// This section handles:
// - Switching between dashboard and calculators
// - Dark/light theme toggle
// - Showing/hiding calculator sections

// Get references to important DOM elements
const dashboard = document.getElementById('dashboard');
const backBtn = document.getElementById('back-btn');
const themeToggleCheckbox = document.getElementById('themeToggleCheckbox');
const body = document.body;
const cards = document.querySelectorAll('.card');
const calculatorSections = document.querySelectorAll('.calculator-section');

// ============================================
// SOUND MANAGER
// ============================================
// Preload UI sounds and expose a safe playSound helper
const soundManager = (() => {
    const basePath = 'public/sounds/ui/';
    const sounds = {
        click: new Audio(`${basePath}btn-click.wav`),
        calculate: new Audio(`${basePath}btn-calculate.wav`),
        remove: new Audio(`${basePath}btn-remove.wav`),
        error: new Audio(`${basePath}error.wav`)
    };

    Object.values(sounds).forEach((audio) => {
        audio.preload = 'auto';
    });

    const playSound = (type) => {
        const audio = sounds[type];
        if (!audio) return;
        try {
            audio.currentTime = 0;
            const playPromise = audio.play();
            if (playPromise && typeof playPromise.catch === 'function') {
                playPromise.catch(() => {
                    // Swallow autoplay or interruption errors
                });
            }
        } catch (err) {
            // Ignore to avoid noisy consoles if playback is blocked
        }
    };

    return { playSound };
})();

const playSound = soundManager.playSound;

// ============================================
// RESET ALL CALCULATORS FUNCTION
// ============================================
// Resets all calculator states when navigating away
function resetAllCalculators() {
    // Reset Standard Calculator
    const display = document.querySelector("#display");
    if (display) {
        display.innerText = "0";
    }
    
    // Reset Age Calculator
    const birthdayEl = document.getElementById("birthday");
    const ageResultEl = document.getElementById("age-result");
    const ageResultCard = document.getElementById("age-result-card");
    if (birthdayEl) birthdayEl.value = "";
    if (ageResultEl) {
        ageResultEl.innerText = "Your age will appear here";
        ageResultEl.style.background = "";
        ageResultEl.style.webkitBackgroundClip = "";
        ageResultEl.style.webkitTextFillColor = "";
        ageResultEl.style.backgroundClip = "";
    }
    if (ageResultCard) ageResultCard.style.display = "none";
    
    // Reset BMI Calculator
    const heightEl = document.getElementById("height");
    const weightEl = document.getElementById("weight");
    const bmiInputEl = document.getElementById("bmi-result");
    const weightConditionEl = document.getElementById("weight-condition");
    if (heightEl) heightEl.value = "180";
    if (weightEl) weightEl.value = "80";
    if (bmiInputEl) bmiInputEl.value = "";
    if (weightConditionEl) {
        weightConditionEl.innerText = "-";
        weightConditionEl.style.color = "";
    }
    
    // Reset Binary Converter
    const decimalNumberEl = document.getElementById("decimal-number");
    const binaryResultEl = document.getElementById("binary-result");
    if (decimalNumberEl) decimalNumberEl.value = "";
    if (binaryResultEl) {
        binaryResultEl.textContent = "-";
        binaryResultEl.style.color = "";
    }
}

// Initialize theme from localStorage (saves user preference) or default to light mode
// localStorage allows the theme choice to persist even after page refresh
let isDarkMode = localStorage.getItem('theme') === 'dark';
if (isDarkMode) {
    body.classList.add('dark-theme');
    body.classList.remove('light-theme');
    // Sync checkbox: checked = dark mode
    if (themeToggleCheckbox) {
        themeToggleCheckbox.checked = true;
    }
} else {
    body.classList.add('light-theme');
    body.classList.remove('dark-theme');
    // Sync checkbox: unchecked = light mode
    if (themeToggleCheckbox) {
        themeToggleCheckbox.checked = false;
    }
}

// Theme toggle functionality
// When user toggles the checkbox, switch between dark and light mode
// Checked = dark mode, Unchecked = light mode
if (themeToggleCheckbox) {
    themeToggleCheckbox.addEventListener('change', () => {
        isDarkMode = themeToggleCheckbox.checked; // Sync with checkbox state
        
        if (isDarkMode) {
            // Apply dark theme styles
            body.classList.add('dark-theme');
            body.classList.remove('light-theme');
            localStorage.setItem('theme', 'dark'); // Save preference
        } else {
            // Apply light theme styles
            body.classList.add('light-theme');
            body.classList.remove('dark-theme');
            localStorage.setItem('theme', 'light'); // Save preference
        }
        
        // Update standard calculator's internal theme if it's currently visible
        // The standard calculator has its own dark/light mode styling
        const standardCalc = document.querySelector('#standard-calculator .calculator');
        if (standardCalc && standardCalc.offsetParent !== null) {
            // offsetParent !== null means the element is visible
            if (isDarkMode) {
                standardCalc.classList.add('dark');
            } else {
                standardCalc.classList.remove('dark');
            }
        }
    });
}

// Navigation: Show calculator and hide dashboard
// When user clicks a calculator card, show that calculator and hide the dashboard
cards.forEach(card => {
    card.addEventListener('click', () => {
        // Get which calculator was clicked from the data-calculator attribute
        // Possible values: 'standard', 'age', 'bmi', 'binary'
        const calculatorType = card.getAttribute('data-calculator');
        
        // Reset all calculators before switching (clears previous calculator state)
        resetAllCalculators();
        
        // Hide the dashboard (main menu)
        dashboard.style.display = 'none';
        
        // Show the back button so user can return to dashboard
        backBtn.style.display = 'block';
        
        // Hide all calculator sections first (only one should be visible at a time)
        calculatorSections.forEach(section => {
            section.style.display = 'none';
        });
        
        // Show the selected calculator section
        // Template literal creates ID like 'standard-calculator', 'age-calculator', etc.
        const selectedCalculator = document.getElementById(`${calculatorType}-calculator`);
        if (selectedCalculator) {
            selectedCalculator.style.display = 'block';
            
            // If it's the standard calculator, sync its theme with the global theme
            // The standard calculator has its own dark/light styling
            if (calculatorType === 'standard') {
                const calc = selectedCalculator.querySelector('.calculator');
                if (isDarkMode) {
                    calc.classList.add('dark');
                } else {
                    calc.classList.remove('dark');
                }
            }
        }
    });
});

// Back to dashboard button
// When clicked, hide the current calculator and show the dashboard again
backBtn.addEventListener('click', () => {
    // Reset all calculators before showing dashboard
    resetAllCalculators();
    
    dashboard.style.display = 'block'; // Show dashboard
    backBtn.style.display = 'none'; // Hide back button (not needed on dashboard)
    // Hide all calculator sections
    calculatorSections.forEach(section => {
        section.style.display = 'none';
    });
});

// ============================================
// STANDARD CALCULATOR LOGIC
// ============================================
// Handles basic arithmetic operations: +, -, *, /, parentheses
// Reused from the original Dark & Light Mode Calculator

const display = document.querySelector("#display");
const calcButtons = document.querySelectorAll("#standard-calculator button");

// Initialize display to show "0" if empty
if (display && (display.innerText === "" || display.innerText === "0")) {
    display.innerText = "0";
}

// Add click event listener to each button in the calculator
calcButtons.forEach((button) => {
    button.addEventListener('click', () => {
        if (button.id === "clear") {
            // Clear button: Reset display to 0
            display.innerText = "0";
            playSound('remove');
        } else if (button.id === "backspace") {
            // Backspace button: Remove last character
            let string = display.innerText.toString();
            if (string.length > 1 && string !== "0") {
                display.innerText = string.substr(0, string.length - 1);
            } else {
                display.innerText = "0";
            }
            playSound('remove');
        } else if (display.innerText !== "" && display.innerText !== "0" && button.id === "equal") {
            // Equal button: Calculate the result
            // Use eval() to evaluate the mathematical expression
            // Note: eval() can be dangerous with user input, but safe here since
            // we control what goes into the display (only numbers and operators)
            try {
                const result = eval(display.innerText);
                display.innerText = result;
                playSound('calculate');
            } catch (error) {
                // If calculation fails (invalid expression), show error
                display.innerText = "Error!";
                setTimeout(() => {
                    display.innerText = "0"; // Reset to 0 after 2 seconds
                }, 2000);
                playSound('error');
            }
        } else if ((display.innerText === "" || display.innerText === "0") && button.id === "equal") {
            // If equal is pressed with empty display, show message
            display.innerText = "Empty!";
            setTimeout(() => {
                display.innerText = "0"; // Reset to 0 after 2 seconds
            }, 2000);
            playSound('error');
        } else {
            // For all other buttons (numbers, operators), append to display
            // If display shows "0", replace it instead of appending (for numbers)
            if (display.innerText === "0" && !isNaN(button.id)) {
                display.innerText = button.id;
            } else {
                display.innerText += button.id;
            }
            playSound('click');
        }
    });
});

// ============================================
// AGE CALCULATOR LOGIC
// ============================================
// Calculates age from date of birth
// Reused from the original Age Calculator

const ageBtn = document.getElementById("age-btn");
const birthdayEl = document.getElementById("birthday");
const ageResultEl = document.getElementById("age-result");
const ageResultCard = document.getElementById("age-result-card");

// Main function to calculate and display age
function calculateAge() {
    const birthdayValue = birthdayEl.value; // Get date from input field
    
    // Validate: Check if user entered a date
    if (birthdayValue === "") {
        // Show error in result card
        ageResultCard.style.display = "block";
        ageResultEl.innerText = "Please enter your birthday";
        ageResultEl.style.background = "linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)";
        ageResultEl.style.webkitBackgroundClip = "text";
        ageResultEl.style.webkitTextFillColor = "transparent";
        ageResultEl.style.backgroundClip = "text";
        playSound('error');
    } else {
        // Calculate age using helper function
        const age = getAge(birthdayValue);
        // Display result with proper grammar (year vs years)
        ageResultEl.innerText = `Your age is ${age} ${age > 1 ? "years" : "year"} old`;
        
        // Reset to default gradient styling
        ageResultEl.style.background = "";
        ageResultEl.style.webkitBackgroundClip = "";
        ageResultEl.style.webkitTextFillColor = "";
        ageResultEl.style.backgroundClip = "";
        
        // Show result card with fade-in animation
        ageResultCard.style.display = "block";
        playSound('calculate');
    }
}

// Helper function to calculate age accurately
// Handles cases where birthday hasn't occurred yet this year
function getAge(birthdayValue) {
    const currentDate = new Date(); // Today's date
    const birthdayDate = new Date(birthdayValue); // Convert input to Date object
    
    // Calculate basic age (year difference)
    let age = currentDate.getFullYear() - birthdayDate.getFullYear();
    const month = currentDate.getMonth() - birthdayDate.getMonth();

    // If birthday hasn't occurred yet this year, subtract 1 from age
    // Check: month is negative OR same month but day hasn't passed
    if (
        month < 0 ||
        (month === 0 && currentDate.getDate() < birthdayDate.getDate())
    ) {
        age--;
    }

    return age;
}

// When user clicks the calculate button, run the calculation
ageBtn.addEventListener("click", calculateAge);

// ============================================
// BMI CALCULATOR LOGIC
// ============================================
// Calculates Body Mass Index (BMI) from height and weight
// Formula: BMI = weight (kg) / height (m)²
// Reused from the original BMI Calculator

const bmiBtn = document.getElementById("bmi-btn");
const bmiInputEl = document.getElementById("bmi-result");
const weightConditionEl = document.getElementById("weight-condition");

// Main function to calculate and display BMI
function calculateBMI() {
    // Get height in cm, convert to meters (divide by 100)
    const heightValue = document.getElementById("height").value / 100;
    // Get weight in kg
    const weightValue = document.getElementById("weight").value;

    // Validate inputs: must be positive numbers
    if (heightValue <= 0 || weightValue <= 0) {
        bmiInputEl.value = "";
        weightConditionEl.innerText = "Please enter valid values";
        playSound('error');
        return; // Exit function early if invalid
    }

    // BMI Formula: weight divided by height squared
    const bmiValue = weightValue / (heightValue * heightValue);
    // Round to 2 decimal places for display
    const roundedBMI = bmiValue.toFixed(2);

    // Display the calculated BMI
    bmiInputEl.value = roundedBMI;

    // Determine weight condition based on BMI ranges
    // Color coding: Blue (underweight), Green (normal), Orange (overweight), Red (obesity)
    if (bmiValue < 18.5) {
        weightConditionEl.innerText = "Underweight";
        weightConditionEl.style.color = "#3498db"; // Blue
    } else if (bmiValue >= 18.5 && bmiValue <= 24.9) {
        weightConditionEl.innerText = "Normal weight";
        weightConditionEl.style.color = "#2ecc71"; // Green
    } else if (bmiValue >= 25 && bmiValue <= 29.9) {
        weightConditionEl.innerText = "Overweight";
        weightConditionEl.style.color = "#f39c12"; // Orange
    } else if (bmiValue >= 30) {
        weightConditionEl.innerText = "Obesity";
        weightConditionEl.style.color = "#e74c3c"; // Red
    }

    playSound('calculate');
}

// When user clicks the calculate button, run the calculation
bmiBtn.addEventListener("click", calculateBMI);

// ============================================
// DECIMAL TO BINARY CONVERTER LOGIC
// ============================================
// Converts decimal (base 10) numbers to binary (base 2)
// Algorithm: Repeatedly divide by 2 and collect remainders
// Reused from the original Decimal to Binary Converter

const binaryBtn = document.getElementById("binary-btn");
const decimalNumberEl = document.getElementById("decimal-number");
const binaryResultEl = document.getElementById("binary-result");

// Main function to convert decimal to binary
function convertToBinary() {
    const decimal = decimalNumberEl.value;

    // Validate: Must be a positive number
    if (decimal === "" || decimal < 0) {
        binaryResultEl.textContent = "Please enter a valid positive number";
        binaryResultEl.style.color = "#e74c3c"; // Red for error
        playSound('error');
        return; // Exit if invalid
    }

    // Conversion algorithm:
    // 1. Divide the number by 2
    // 2. Record the remainder (0 or 1)
    // 3. Repeat with the quotient until it becomes 0
    // 4. Read remainders from bottom to top for binary result
    
    let tempDecimal = parseInt(decimal); // Working copy of the number
    let rem = 0; // Remainder (will be 0 or 1)
    let binary = 0; // Final binary result
    let place = 1; // Place value (1, 10, 100, 1000, etc. for binary digits)

    while (tempDecimal > 0) {
        rem = tempDecimal % 2; // Get remainder (0 or 1)
        binary = binary + rem * place; // Add to binary result at current place
        tempDecimal = parseInt(tempDecimal / 2); // Divide by 2 (integer division)
        place = place * 10; // Move to next place (ones, tens, hundreds, etc.)
    }

    // Display the binary result
    binaryResultEl.textContent = binary;
    binaryResultEl.style.color = ""; // Reset to default color
    playSound('calculate');
}

// When user clicks the convert button, run the conversion
binaryBtn.addEventListener("click", convertToBinary);

// ============================================
// KEYBOARD SHORTCUTS
// ============================================
// Allow users to press Enter key instead of clicking buttons
// This improves user experience and accessibility

// Enter key for binary converter
decimalNumberEl.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        convertToBinary();
    }
});

// Enter key for age calculator
birthdayEl.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        calculateAge();
    }
});

// Enter key for BMI calculator (works from either input field)
document.getElementById("height").addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        calculateBMI();
    }
});

document.getElementById("weight").addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        calculateBMI();
    }
});

