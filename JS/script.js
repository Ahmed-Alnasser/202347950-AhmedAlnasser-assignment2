document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle'); // to change button text later
    const htmlElement = document.documentElement; // to change theme on demand

    // Light mode by default
    htmlElement.setAttribute('data-theme', 'light');
    themeToggle.innerText = 'Dark Mode ☀️';

    // Dark mode toggle on button click (DOM)
    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        
        if (currentTheme === 'dark') {
            htmlElement.setAttribute('data-theme', 'light');
            themeToggle.innerText = 'Dark Mode 🌙';
            localStorage.setItem('theme', 'light');
        } else {
            htmlElement.setAttribute('data-theme', 'dark');
            themeToggle.innerText = 'Light Mode ☀️';
            localStorage.setItem('theme', 'dark');
        }
    });

    // Typewriter Effect on tagline
    const tagline = document.querySelector('.tagline');
    const text = tagline.innerText.trim(); // Get the text and trim extra whitespace around it
    tagline.innerText = ''; // Clear existing text
    
    let i = 0;
    let isDeleting = false;
    
    function typeWriter() {
        if (!isDeleting) {
            // Typing
            if (i < text.length) {
                if (text.charAt(i) === ' ') {
                    tagline.innerHTML += '&nbsp;';
                } else {
                    tagline.innerText += text.charAt(i);
                }
                i++;
                setTimeout(typeWriter, 100);
            } else {
                // Done typing, wait before deleting
                isDeleting = true;
                setTimeout(typeWriter, 2000); // Wait 2 seconds
            }
        } else {
            // Deleting
            if (i > 0) {
                tagline.innerText = tagline.innerText.slice(0, -1);
                i--;
                setTimeout(typeWriter, 50); // Faster deletion
            } else {
                // Done deleting, restart typing
                isDeleting = false;
                tagline.innerText = ''; // Ensure clean slate
                setTimeout(typeWriter, 500); // Small pause before typing again
            }
        }
    }
    
    // Start typing after a short delay
    setTimeout(typeWriter, 500);
});

// Simple Modal Functions
function showOxfordModal() {
    document.getElementById("oxfordModal").style.display = "block";
}
function hideOxfordModal() {
    document.getElementById("oxfordModal").style.display = "none";
}

function showKGSPModal() {
    document.getElementById("kgspModal").style.display = "block";
}
function hideKGSPModal() {
    document.getElementById("kgspModal").style.display = "none";
}

var currentOxfordImage = 1;
function nextOxfordImg() {
    if (currentOxfordImage === 1) {
        document.getElementById("oxfordImg").src = "assets/images/Oxford2.jpeg";
        currentOxfordImage = 2;
    }
}
function prevOxfordImg() {
    if (currentOxfordImage === 2) {
        document.getElementById("oxfordImg").src = "assets/images/Oxford1.jpeg";
        currentOxfordImage = 1;
    }
}

// Close modal when clicking outside of it
window.onclick = function(event) {
    if (event.target == document.getElementById("oxfordModal")) {
        hideOxfordModal();
    }
    if (event.target == document.getElementById("kgspModal")) {
        hideKGSPModal();
    }
}
