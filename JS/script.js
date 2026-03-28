document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle'); // to change button text later
    const htmlElement = document.documentElement; // to change theme on demand

    // Helper function for friendly, non-alarming error messages
    function showThemeErrorToast(message) {
        if (document.getElementById("theme-error-toast")) return;
        var toast = document.createElement("div");
        toast.id = "theme-error-toast";
        toast.innerHTML = "ℹ️ " + message;
        toast.style.position = "fixed";
        toast.style.bottom = "20px";
        toast.style.right = "20px";
        toast.style.backgroundColor = "#3b82f6"; // Friendly blue color, not red/alarming
        toast.style.color = "white";
        toast.style.padding = "14px 20px";
        toast.style.borderRadius = "8px";
        toast.style.fontSize = "0.95rem";
        toast.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
        toast.style.zIndex = "9999";
        toast.style.cursor = "pointer";
        toast.style.opacity = "0"; // Start hidden
        toast.style.transform = "translateY(20px)"; // Start lower
        toast.style.transition = "opacity 0.4s ease, transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)";
        
        // Remove toast with transition on click
        toast.onclick = function() { 
            toast.style.opacity = "0";
            toast.style.transform = "translateY(20px)";
            setTimeout(function() { if (toast.parentNode) toast.remove(); }, 400); 
        };
        
        document.body.appendChild(toast);
        
        // Trigger fade-in next frame
        setTimeout(function() {
            toast.style.opacity = "1";
            toast.style.transform = "translateY(0)";
        }, 10);
        
        // Auto-dismiss smoothly after 5 seconds
        setTimeout(function() {
            toast.style.opacity = "0";
            toast.style.transform = "translateY(20px)";
            setTimeout(function() { if (toast.parentNode) toast.remove(); }, 400); 
        }, 5000);
    }

    // Load saved theme from localStorage, default to light
    var savedTheme = 'light';
    try {
        var stored = localStorage.getItem('theme');
        if (stored) {
            savedTheme = stored;
        } else {
            // If data is missing (e.g., cleared by user), show the message
            showThemeErrorToast("No saved theme found. Defaulting to light mode.");
            localStorage.setItem('theme', 'light'); // Save the default so it only alerts once
        }
    } catch (e) {
        showThemeErrorToast("Could not load your theme preference. Defaulting to light mode.");
    }
    
    htmlElement.setAttribute('data-theme', savedTheme);
    if (savedTheme === 'dark') {
        themeToggle.innerText = 'Light Mode ☀️';
    } else {
        themeToggle.innerText = 'Dark Mode 🌙';
    }

    // Dark mode toggle on button click (DOM)
    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        // Apply instantly
        htmlElement.setAttribute('data-theme', newTheme);
        themeToggle.innerText = newTheme === 'dark' ? 'Light Mode ☀️' : 'Dark Mode 🌙';
        
        // Save quietly if possible, show friendly toast on failure
        try {
            localStorage.setItem('theme', newTheme);
        } catch (e) {
            showThemeErrorToast("Sorry, we couldn't save your theme preference right now.");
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
    document.getElementById("oxfordModal").classList.add("show");
}
function hideOxfordModal() {
    document.getElementById("oxfordModal").classList.remove("show");
}

function showKGSPModal() {
    document.getElementById("kgspModal").classList.add("show");
}
function hideKGSPModal() {
    document.getElementById("kgspModal").classList.remove("show");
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
