// Global variables
let currentSection = 0;
const sections = ['opening', 'message1', 'message2', 'message3', 'message4', 'message5', 'final'];
let isTransitioning = false;

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    initializeParticles();
    setupEventListeners();
    showSection(0);
    
    // Start opening animation
    setTimeout(() => {
        document.querySelector('.opening-section').classList.add('active');
    }, 500);
});

// Create floating particles
function initializeParticles() {
    const particlesContainer = document.querySelector('.particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        createParticle(particlesContainer);
    }
    
    // Continuously create new particles
    setInterval(() => {
        createParticle(particlesContainer);
    }, 2000);
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Random position and properties
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDuration = (Math.random() * 4 + 4) + 's';
    particle.style.animationDelay = Math.random() * 2 + 's';
    
    // Random colors
    const colors = ['rgba(255, 182, 193, 0.6)', 'rgba(221, 160, 221, 0.6)', 'rgba(176, 224, 230, 0.6)'];
    particle.style.background = colors[Math.floor(Math.random() * colors.length)];
    
    container.appendChild(particle);
    
    // Remove particle after animation
    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
        }
    }, 8000);
}

// Setup event listeners
function setupEventListeners() {
    // Start heart click
    document.getElementById('startHeart').addEventListener('click', () => {
        nextSection();
    });
    
    // Navigation items
    document.querySelectorAll('.nav-item').forEach((item, index) => {
        item.addEventListener('click', () => {
            if (!isTransitioning) {
                showSection(index);
            }
        });
    });
    
    // Surprise button
    document.getElementById('surpriseBtn').addEventListener('click', createHeartShower);
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (isTransitioning) return;
        
        if (e.key === 'ArrowDown' || e.key === ' ') {
            e.preventDefault();
            nextSection();
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            previousSection();
        }
    });
    
    // Touch/swipe support for mobile
    let touchStartY = 0;
    let touchEndY = 0;
    
    document.addEventListener('touchstart', (e) => {
        touchStartY = e.changedTouches[0].screenY;
    });
    
    document.addEventListener('touchend', (e) => {
        touchEndY = e.changedTouches[0].screenY;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartY - touchEndY;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextSection();
            } else {
                previousSection();
            }
        }
    }
}

// Section navigation
function showSection(index) {
    if (isTransitioning || index < 0 || index >= sections.length) return;
    
    isTransitioning = true;
    currentSection = index;
    
    // Hide all sections
    document.querySelectorAll('section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show current section
    const currentSectionElement = document.getElementById(sections[index]);
    currentSectionElement.classList.add('active');
    
    // Update navigation dots
    updateNavigationDots(index);
    
    // Add entrance animation
    setTimeout(() => {
        currentSectionElement.style.opacity = '1';
        currentSectionElement.style.transform = 'translateY(0)';
    }, 100);
    
    // Reset transition flag
    setTimeout(() => {
        isTransitioning = false;
    }, 1000);
}

function nextSection() {
    if (currentSection < sections.length - 1) {
        showSection(currentSection + 1);
    }
}

function previousSection() {
    if (currentSection > 0) {
        showSection(currentSection - 1);
    }
}

function updateNavigationDots(activeIndex) {
    document.querySelectorAll('.nav-item').forEach((item, index) => {
        item.classList.toggle('active', index === activeIndex);
    });
}

// Heart shower effect
function createHeartShower() {
    const heartShower = document.getElementById('heartShower');
    heartShower.style.display = 'block';
    
    const heartEmojis = ['💖', '💕', '💝', '💗', '💓', '💘', '💞', '💟'];
    const showerDuration = 3000;
    const heartCount = 50;
    
    // Create hearts
    for (let i = 0; i < heartCount; i++) {
        setTimeout(() => {
            createShowerHeart(heartShower, heartEmojis);
        }, i * (showerDuration / heartCount));
    }
    
    // Hide shower after animation
    setTimeout(() => {
        heartShower.style.display = 'none';
        heartShower.innerHTML = '';
    }, showerDuration + 1000);
}

function createShowerHeart(container, emojis) {
    const heart = document.createElement('div');
    heart.className = 'shower-heart';
    heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    
    // Random position and properties
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (Math.random() * 1 + 1.5) + 'rem';
    heart.style.animationDuration = (Math.random() * 1 + 2) + 's';
    
    container.appendChild(heart);
    
    // Remove heart after animation
    setTimeout(() => {
        if (heart.parentNode) {
            heart.parentNode.removeChild(heart);
        }
    }, 3000);
}

// Add floating animation to icons
function animateIcons() {
    const icons = document.querySelectorAll('.icon');
    icons.forEach((icon, index) => {
        icon.style.animationDelay = (index * 0.2) + 's';
    });
}

// Enhanced sparkle effect
function enhanceSparkles() {
    const sparkles = document.querySelectorAll('.sparkle');
    sparkles.forEach((sparkle, index) => {
        sparkle.style.animationDelay = (index * 0.3) + 's';
    });
}

// Firework effect for final section
function triggerFireworks() {
    const fireworks = document.querySelectorAll('.firework');
    fireworks.forEach((firework, index) => {
        firework.style.animationDelay = (index * 0.5) + 's';
    });
}

// Smooth scroll to section
function smoothScrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Add parallax effect to background
function addParallaxEffect() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('.particles');
        const speed = scrolled * 0.5;
        
        if (parallax) {
            parallax.style.transform = `translateY(${speed}px)`;
        }
    });
}

// Initialize additional effects
document.addEventListener('DOMContentLoaded', function() {
    // Add these after the main initialization
    setTimeout(() => {
        animateIcons();
        enhanceSparkles();
        addParallaxEffect();
    }, 1000);
    
    // Trigger fireworks when reaching final section
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && entry.target.id === 'final') {
                triggerFireworks();
            }
        });
    });
    
    const finalSection = document.getElementById('final');
    if (finalSection) {
        observer.observe(finalSection);
    }
});

// Add some extra magical effects
function addMagicalEffects() {
    // Add twinkling effect to stars
    const stars = document.querySelectorAll('.star');
    stars.forEach(star => {
        star.style.animation = 'twinkle 2s ease-in-out infinite';
    });
    
    // Add rainbow effect to rainbow emoji
    const rainbow = document.querySelector('.rainbow');
    if (rainbow) {
        rainbow.style.animation = 'rainbow 3s ease-in-out infinite';
    }
}

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes twinkle {
        0%, 100% { opacity: 0.3; transform: scale(0.8); }
        50% { opacity: 1; transform: scale(1.2); }
    }
    
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
    
    .message-section.active .message-text {
        animation: typewriter 2s steps(40, end);
    }
    
    @keyframes typewriter {
        from { width: 0; }
        to { width: 100%; }
    }
`;
document.head.appendChild(style);

// Initialize magical effects
setTimeout(addMagicalEffects, 2000);
