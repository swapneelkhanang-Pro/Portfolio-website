// Tab Switching Functionality
function initTabs() {
    const navLinks = document.querySelectorAll('.nav-link[data-tab]');
    const tabContents = document.querySelectorAll('.tab-content');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Get the target tab
            const targetTab = link.getAttribute('data-tab');
            
            // Remove active class from all nav links
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            
            // Add active class to clicked link
            link.classList.add('active');
            
            // Hide all tab contents
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Show target tab content
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.classList.add('active');
                // Scroll to top of page
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
            
            // Close mobile menu if open
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
    
    // Show home tab by default
    const homeTab = document.getElementById('home');
    if (homeTab) {
        homeTab.classList.add('active');
    }
}

// Initialize tabs on page load
document.addEventListener('DOMContentLoaded', () => {
    initTabs();
});

// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Initialize EmailJS
// Replace 'YOUR_PUBLIC_KEY' with your EmailJS public key
// Get it from: https://dashboard.emailjs.com/admin/integration
(function() {
    if (typeof emailjs !== 'undefined') {
        emailjs.init("YOUR_PUBLIC_KEY"); // You'll need to replace this with your actual EmailJS public key
    }
})();

// Contact Form Handling
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        // Basic validation
        if (!name || !email || !subject || !message) {
            showMessage('Please fill in all fields.', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showMessage('Please enter a valid email address.', 'error');
            return;
        }
        
        // Disable submit button to prevent multiple submissions
        const submitBtn = contactForm.querySelector('.submit-btn');
        const originalBtnText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
        
        // Prepare email parameters
        const templateParams = {
            from_name: name,
            from_email: email,
            subject: subject,
            message: message,
            to_email: 'your-email@example.com' // This will be set in EmailJS template
        };
        
        // Send email using EmailJS
        // Replace 'YOUR_SERVICE_ID' and 'YOUR_TEMPLATE_ID' with your actual IDs
        if (typeof emailjs !== 'undefined') {
            emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
                .then(function(response) {
                    showMessage('Thank you for your message! I will get back to you soon.', 'success');
                    contactForm.reset();
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalBtnText;
                }, function(error) {
                    showMessage('Sorry, there was an error sending your message. Please try again or contact me directly.', 'error');
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalBtnText;
                    console.error('EmailJS Error:', error);
                });
        } else {
            // Fallback if EmailJS is not loaded
            showMessage('Email service is not configured. Please contact me directly.', 'error');
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
        }
    });
}

// Function to show messages (you can customize this to show styled messages instead of alerts)
function showMessage(message, type) {
    // Simple alert for now - you can replace this with a custom modal/notification
    alert(message);
    
    // Optional: Create a custom notification element
    // const notification = document.createElement('div');
    // notification.className = `notification ${type}`;
    // notification.textContent = message;
    // document.body.appendChild(notification);
    // setTimeout(() => notification.remove(), 5000);
}

// Dynamic Year in Footer
const currentYearElement = document.getElementById('current-year');
if (currentYearElement) {
    currentYearElement.textContent = new Date().getFullYear();
}

// Profile Picture Error Handling
const profilePic = document.getElementById('profile-pic');
if (profilePic) {
    // Check if image exists, if not use placeholder
    profilePic.addEventListener('error', function() {
        if (this.src && !this.src.includes('profile-placeholder.svg')) {
            this.src = 'profile-placeholder.svg';
        }
    });
    
    // Try to load the image, fallback to placeholder if it doesn't exist
    const img = new Image();
    img.onerror = function() {
        if (profilePic.src && !profilePic.src.includes('profile-placeholder.svg')) {
            profilePic.src = 'profile-placeholder.svg';
        }
    };
    img.src = profilePic.src;
}

// Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Add fade-in class to elements
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.skill-item, .experience-item, .education-card, .project-card, .cert-card, .research-item, .talk-card, .video-card, .blog-card, .hobby-card');
    
    animateElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
});

// Skill Progress Animation
const skillBars = document.querySelectorAll('.skill-progress');
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const width = entry.target.style.width;
            entry.target.style.width = '0%';
            setTimeout(() => {
                entry.target.style.width = width;
            }, 100);
            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

skillBars.forEach(bar => {
    skillObserver.observe(bar);
});
