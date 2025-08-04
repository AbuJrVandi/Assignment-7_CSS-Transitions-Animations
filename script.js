// script.js - JavaScript functions for the interactive experience

// Part 2: JavaScript Functions - Scope, Parameters & Return Values

// Function with parameters and return value
function calculateSum(a, b) {
    // Local scope variables
    const result = a + b;
    console.log(`Calculating sum of ${a} and ${b}`);
    return result;
}

// Function demonstrating scope
function demonstrateScope() {
    // Global variable
    var globalVar = "I'm global";
    
    // Local variable
    let localVar = "I'm local";
    
    function innerFunction() {
        // Inner function can access outer function variables
        let innerVar = "I'm in inner function";
        return `${globalVar}, ${localVar}, ${innerVar}`;
    }
    
    return innerFunction();
}

// Reusable function to change background color
function changeBackgroundColor() {
    const colors = [
        '#f4f4f4',
        '#e3f2fd',
        '#e8f5e9',
        '#fff3e0',
        '#fce4ec'
    ];
    
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
    
    // Add animation class to sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.classList.add('animated-bg');
        setTimeout(() => {
            section.classList.remove('animated-bg');
        }, 1000);
    });
    
    return `Background changed to ${randomColor}`;
}

// Reusable function to reset page
function resetPage() {
    document.body.style.backgroundColor = '#f4f4f4';
    
    // Reset input values
    document.getElementById('number1').value = 5;
    document.getElementById('number2').value = 3;
    document.getElementById('result').textContent = 'Result will appear here';
    document.getElementById('scope-result').textContent = 'Scope results will appear here';
    
    // Remove animation classes
    const animatedElements = document.querySelectorAll('.animate, .animated-bg');
    animatedElements.forEach(el => {
        el.classList.remove('animate', 'animated-bg');
    });
    
    // Hide modal if open
    const modal = document.getElementById('modal');
    modal.classList.remove('show');
    modal.style.display = 'none';
    
    return 'Page reset to initial state';
}

// Part 3: Combining CSS Animations with JavaScript

// Function to trigger CSS animation
function triggerAnimation(elementId) {
    const element = document.getElementById(elementId);
    
    // Remove animation class to reset
    element.classList.remove('animate');
    
    // Trigger reflow
    void element.offsetWidth;
    
    // Add animation class
    element.classList.add('animate');
    
    // Remove class after animation completes
    setTimeout(() => {
        element.classList.remove('animate');
    }, 1000);
    
    return 'Animation triggered';
}

// Function to toggle keyframe animation
function toggleAnimation() {
    const pulseElement = document.querySelector('.pulse-element');
    const button = document.getElementById('toggle-animation');
    
    if (pulseElement.classList.contains('paused')) {
        pulseElement.classList.remove('paused');
        button.textContent = 'Pause Animation';
        return 'Animation resumed';
    } else {
        pulseElement.classList.add('paused');
        button.textContent = 'Resume Animation';
        return 'Animation paused';
    }
}

// Modal functions
function openModal() {
    const modal = document.getElementById('modal');
    modal.style.display = 'block';
    // Trigger reflow
    void modal.offsetWidth;
    modal.classList.add('show');
    return 'Modal opened';
}

function closeModal() {
    const modal = document.getElementById('modal');
    modal.classList.remove('show');
    
    // Hide modal after animation completes
    setTimeout(() => {
        modal.style.display = 'none';
    }, 300);
    
    return 'Modal closed';
}

// Event Listeners

document.addEventListener('DOMContentLoaded', function() {
    // Part 2: JavaScript Functions Event Listeners
    
    // Calculate sum button
    document.getElementById('calculate-btn').addEventListener('click', function() {
        const num1 = parseFloat(document.getElementById('number1').value);
        const num2 = parseFloat(document.getElementById('number2').value);
        
        if (isNaN(num1) || isNaN(num2)) {
            document.getElementById('result').textContent = 'Please enter valid numbers';
            return;
        }
        
        const sum = calculateSum(num1, num2);
        document.getElementById('result').textContent = `${num1} + ${num2} = ${sum}`;
    });
    
    // Scope demonstration button
    document.getElementById('scope-btn').addEventListener('click', function() {
        const scopeResult = demonstrateScope();
        document.getElementById('scope-result').textContent = scopeResult;
    });
    
    // Change background color button
    document.getElementById('color-btn').addEventListener('click', function() {
        const result = changeBackgroundColor();
        console.log(result);
    });
    
    // Reset page button
    document.getElementById('reset-btn').addEventListener('click', function() {
        const result = resetPage();
        console.log(result);
    });
    
    // Part 3: CSS + JS Integration Event Listeners
    
    // Animate box button
    document.getElementById('animate-btn').addEventListener('click', function() {
        triggerAnimation('animate-btn').then(result => console.log(result));
        // Actually call the function directly since it's not async
        triggerAnimation('animation-box');
    });
    
    // Toggle animation button
    document.getElementById('toggle-animation').addEventListener('click', function() {
        const result = toggleAnimation();
        console.log(result);
    });
    
    // Modal event listeners
    document.getElementById('open-modal').addEventListener('click', function() {
        const result = openModal();
        console.log(result);
    });
    
    // Close modal when clicking on X
    document.querySelector('.close').addEventListener('click', function() {
        const result = closeModal();
        console.log(result);
    });
    
    // Close modal when clicking outside of it
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('modal');
        if (event.target === modal) {
            const result = closeModal();
            console.log(result);
        }
    });
    
    console.log('Interactive page loaded successfully!');
});

// Additional utility functions

// Function to get current date and time
function getCurrentDateTime() {
    return new Date().toLocaleString();
}

// Function to validate email (demonstrates parameters and return)
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Function to calculate factorial (demonstrates recursion)
function calculateFactorial(n) {
    if (n <= 1) return 1;
    return n * calculateFactorial(n - 1);
}

// Export functions for potential reuse (if using modules)
// Note: This would require changing script type to module in HTML
/*
export {
    calculateSum,
    demonstrateScope,
    changeBackgroundColor,
    resetPage,
    triggerAnimation,
    toggleAnimation,
    openModal,
    closeModal,
    getCurrentDateTime,
    validateEmail,
    calculateFactorial
};
*/