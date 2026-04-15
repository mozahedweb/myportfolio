// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close menu when clicking on a nav link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Update active nav link based on scroll position
window.addEventListener('scroll', () => {
    updateActiveNavLink();
});

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
}

// Smooth scroll behavior for same-page nav hash links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (!href.startsWith('#')) {
            return; // allow navigation to other pages normally
        }

        e.preventDefault();
        const targetId = href.slice(1);
        const targetSection = document.getElementById(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Contact Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const form = e.target;
        const formData = new FormData(form);
        
        // Get form values
        const name = form.elements[0].value;
        const email = form.elements[1].value;
        const subject = form.elements[2].value;
        const message = form.elements[3].value;
        
        // Show success message
        showFormMessage('success', 'Thank you for your message! I\'ll get back to you soon.');
        
        // Reset form
        form.reset();
        
        // In a real application, you would send this data to a server
        console.log('Form Data:', { name, email, subject, message });
    });
}

// Show form message
function showFormMessage(type, message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `form-message form-message-${type}`;
    messageDiv.textContent = message;
    
    const form = document.getElementById('contactForm');
    form.insertAdjacentElement('beforebegin', messageDiv);
    
    // Remove message after 5 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}

// Add form message styles dynamically
const style = document.createElement('style');
style.textContent = `
    .form-message {
        padding: 1rem;
        margin-bottom: 1rem;
        border-radius: 5px;
        animation: slideIn 0.3s ease;
    }
    
    .form-message-success {
        background: #d4edda;
        color: #155724;
        border: 1px solid #c3e6cb;
    }
    
    .form-message-error {
        background: #f8d7da;
        color: #721c24;
        border: 1px solid #f5c6cb;
    }
    
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateY(-10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Scroll animations for cards
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe cards
const cards = document.querySelectorAll('.service-card, .project-card, .skill-item, .stat-card');
cards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.animationDelay = `${index * 0.1}s`;
    observer.observe(card);
});

// Add fadeInUp animation
const animationStyle = document.createElement('style');
animationStyle.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(animationStyle);

// Validate email format
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Enhance form validation
const formInputs = document.querySelectorAll('.contact-form input, .contact-form textarea');
formInputs.forEach(input => {
    input.addEventListener('blur', () => {
        if (input.type === 'email' && input.value && !isValidEmail(input.value)) {
            input.style.borderColor = '#f5576c';
        } else {
            input.style.borderColor = '#e0e0e0';
        }
    });
});

// Scroll to top functionality
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Show scroll-to-top button on scroll
window.addEventListener('scroll', () => {
    const scrollButton = document.getElementById('scrollToTop');
    if (window.pageYOffset > 300) {
        if (!scrollButton) {
            createScrollButton();
        }
    } else if (scrollButton) {
        scrollButton.remove();
    }
});

function createScrollButton() {
    const button = document.createElement('button');
    button.id = 'scrollToTop';
    button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #667eea, #764ba2);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 999;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        animation: slideInUp 0.3s ease;
        font-size: 1.2rem;
    `;
    
    button.addEventListener('click', scrollToTop);
    document.body.appendChild(button);
}

// Hamburger animation
hamburger.addEventListener('click', function() {
    const spans = this.querySelectorAll('span');
    spans.forEach(span => {
        span.style.transition = 'all 0.3s ease';
    });
    
    if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(10px, 10px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -7px)';
    } else {
        spans[0].style.transform = 'rotate(0) translate(0, 0)';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'rotate(0) translate(0, 0)';
    }
});

// Add slide up animation style
const slideUpStyle = document.createElement('style');
slideUpStyle.textContent = `
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(slideUpStyle);

function splitTextForAnimation(selector, delayStep = 0.05, baseDelay = 0) {
    document.querySelectorAll(selector).forEach(el => {
        const text = el.textContent;
        el.textContent = '';

        text.split('').forEach((char, index) => {
            const span = document.createElement('span');
            span.textContent = char;
            if (char === ' ') {
                span.classList.add('space');
            }
            span.style.animationDelay = `${baseDelay + index * delayStep}s`;
            el.appendChild(span);
        });
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateActiveNavLink();
    splitTextForAnimation('.hero-title .char-animate', 0.05, 0.15);
    splitTextForAnimation('.hero-role.char-animate', 0.05, 1.1);
});
