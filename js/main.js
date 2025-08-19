// DOM Elements
const preloader = document.querySelector('.preloader');
const progressBar = document.querySelector('.progress-bar');
const navLinkElements = document.querySelectorAll('.nav-link');
const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.nav-links');
const navOverlay = document.querySelector('.nav-overlay');
const form = document.getElementById('contactForm');

// Skills Data - Limited to 6 key tech stacks
const skills = [
    { name: 'HTML5', icon: 'ph-code' },
    { name: 'CSS3', icon: 'ph-paint-brush' },
    { name: 'JavaScript', icon: 'ph-file-js' },
    { name: 'React', icon: 'ph-atom' },
    { name: 'Node.js', icon: 'ph-terminal-window' },
    { name: 'MongoDB', icon: 'ph-database' }
];

// Projects Data
const projects = [
    {
        title: 'E-Commerce Platform',
        description: 'A modern web application built with React and Node.js',
        tags: ['React', 'Node.js', 'MongoDB'],
        image: 'project-1.png'
    },
    {
        title: 'Fitness Tracker',
        description: 'Mobile app for fitness tracking and workout plans',
        tags: ['React Native', 'GraphQL', 'MongoDB'],
        image: 'project-3.png'
    },
    {
        title: 'AI Content System',
        description: 'AI-powered content recommendation system',
        tags: ['Python', 'TensorFlow', 'Django'],
        image: 'project-4.png'
    },
    {
        title: 'Blockchain Solution',
        description: 'Blockchain-based supply chain solution',
        tags: ['Ethereum', 'Solidity', 'Web3.js'],
        image: 'project-5.png'
    }
];

// Initialize Locomotive Scroll
const locoScroll = new LocomotiveScroll({
    el: document.querySelector('[data-scroll-container]'),
    smooth: true,
    smoothMobile: false,
    getDirection: true,
    touchMultiplier: 2.5,
    smartphone: { smooth: true },
    tablet: { smooth: true }
});

// Update Locomotive Scroll on window resize
window.addEventListener('resize', () => {
    locoScroll.update();
});

// GSAP Register Plugin
gsap.registerPlugin(ScrollTrigger);

// Preloader Animation
function initPreloader() {
    // Reset preloader state
    preloader.style.display = 'flex';
    preloader.style.opacity = '1';
    preloader.style.visibility = 'visible';
    
    // Reset progress bar
    gsap.set(progressBar, { width: '0%' });
    
    // Create timeline for preloader animation
    const preloaderTl = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        onComplete: () => {
            // Fade out preloader
            gsap.to(preloader, {
                opacity: 0,
                duration: 0.8,
                ease: 'power2.inOut',
                onComplete: () => {
                    preloader.classList.add('hidden');
                    document.body.style.overflow = 'auto';
                    // Initialize animations after preloader is hidden
                    initAnimations();
                }
            });
        }
    });
    
    // Animate progress bar
    preloaderTl.to(progressBar, {
        width: '100%',
        duration: 2.5,
        ease: 'power2.inOut'
    }, 0.5); // Start after a small delay
    
    return preloaderTl;
}

// Initialize Animations
function initAnimations() {
    // Hero section animation
    gsap.from('.hero-title, .hero-subtitle, .cta-button', {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out'
    });

    // About section animation
    gsap.from('.about-image', {
        x: -100,
        opacity: 0,
        scrollTrigger: {
            trigger: '.about',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        duration: 1,
        ease: 'power3.out'
    });

    gsap.from('.about-content', {
        x: 100,
        opacity: 0,
        scrollTrigger: {
            trigger: '.about',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        duration: 1,
        ease: 'power3.out',
        delay: 0.3
    });

    // Skills animation
    const skillItems = document.querySelectorAll('.skill-item');
    gsap.from(skillItems, {
        // y: 50,
        // opacity: 0,
        // stagger: 0.05,
        // scrollTrigger: {
        //     trigger: '.skills-grid',
        //     start: 'top 90%',
        //     toggleActions: 'play none none none'
        // },
        // duration: 0.5,
        // ease: 'back.out(1.7)'
    });

    // Projects animation
    const projectCards = document.querySelectorAll('.project-card');
    gsap.from(projectCards, {
        // y: 100,
        // opacity: 0,
        // stagger: 0.1,
        // scrollTrigger: {
        //     trigger: '.projects',
        //     start: 'top 90%',
        //     toggleActions: 'play none none none'
        // },
        // duration: 0.8,
        // ease: 'power3.out'
    });

    // Contact form animation
    gsap.from('.contact-form', {
        x: -50,
        opacity: 0,
        scrollTrigger: {
            trigger: '.contact',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        duration: 1,
        ease: 'power3.out'
    });

    gsap.from('.contact-model', {
        x: 50,
        opacity: 0,
        scrollTrigger: {
            trigger: '.contact',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        duration: 1,
        ease: 'power3.out',
        delay: 0.3
    });
}

// Populate Skills
function populateSkills() {
    const skillsGrid = document.querySelector('.skills-grid');
    if (!skillsGrid) {
        console.error('Skills grid element not found');
        return;
    }
    
    try {
        // Clear any existing content
        skillsGrid.innerHTML = '';
        
        // Add skills to the grid
        skills.forEach(skill => {
            const skillItem = document.createElement('div');
            skillItem.className = 'skill-item';
            skillItem.setAttribute('data-skill', skill.name.toLowerCase());
            
            // Create icon element with fallback
            const icon = document.createElement('i');
            icon.className = `ph ${skill.icon}`;
            
            // If Phosphor Icons fail to load, show a fallback
            setTimeout(() => {
                if (!icon.offsetParent) { // Check if icon is not rendered
                    console.warn(`Icon not found: ${skill.icon}, using fallback`);
                    icon.className = 'ph ph-code';
                }
            }, 1000);
            
            const text = document.createElement('span');
            text.textContent = skill.name;
            
            skillItem.appendChild(icon);
            skillItem.appendChild(text);
            skillsGrid.appendChild(skillItem);
        });
        
        console.log('Skills populated successfully');
    } catch (error) {
        console.error('Error populating skills:', error);
    }
}

// Populate Projects
function populateProjects() {
    const projectsTrack = document.querySelector('.projects-track');
    if (!projectsTrack) return;

    projects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';
        
        const tagsHTML = project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('');
        
        projectCard.innerHTML = `
            <div class="project-image">
                <img src="${project.image}" alt="${project.title}">
            </div>
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-tags">${tagsHTML}</div>
                <a href="#" class="project-link">View Project</a>
            </div>
        `;
        projectsTrack.appendChild(projectCard);
    });
}

// Mobile menu toggle

function toggleMenu() {
    const isOpen = hamburger.classList.toggle('active');
    mobileNav.classList.toggle('active', isOpen);
    navOverlay.classList.toggle('active', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
    
    // Toggle aria-expanded for accessibility
    hamburger.setAttribute('aria-expanded', isOpen);
}

// Toggle menu on hamburger click
hamburger.addEventListener('click', toggleMenu);

// Close menu when clicking on overlay
navOverlay.addEventListener('click', () => {
    if (hamburger.classList.contains('active')) {
        toggleMenu();
    }
});

// Close menu when clicking on nav links
navLinkElements.forEach(link => {
    link.addEventListener('click', () => {
        if (hamburger.classList.contains('active')) {
            toggleMenu();
        }
    });
});

// Close menu on escape key
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && hamburger.classList.contains('active')) {
        toggleMenu();
    }
});

// Smooth Scroll for Navigation Links
function smoothScroll() {
    navLinkElements.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Close mobile menu if open
                if (mobileNav.classList.contains('active')) {
                    toggleMenu();
                }
                
                // Smooth scroll to target
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Form Submission
function handleFormSubmit(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Here you would typically send the data to a server
    console.log('Form submitted:', data);
    
    // Show success message
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = 'Message Sent!';
    submitBtn.style.background = '#4CAF50';
    
    // Reset form
    form.reset();
    
    // Revert button after delay
    setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.style.background = '';
    }, 3000);
}

// Handle scroll effects
function handleScroll() {
    // Add/remove scrolled class to navbar
    if (window.scrollY > 50) {
        document.querySelector('.navbar').classList.add('scrolled');
    } else {
        document.querySelector('.navbar').classList.remove('scrolled');
    }

    // Update active nav link based on scroll position
    const scrollPosition = window.scrollY + 100;
    
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// Initialize Event Listeners
function initEventListeners() {
    // Mobile menu toggle
    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileNav);
    }
    
    // Smooth scroll for navigation links
    smoothScroll();
    
    // Form submission
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (mobileNav.classList.contains('active')) {
                toggleMobileNav();
            }
        });
    });
    
    // Add scroll event listener
    window.addEventListener('scroll', handleScroll);
    
    // Initial call to set active state on page load
    handleScroll();
}

// Initialize the application
function init() {
    // Prevent scrolling during preloader
    document.body.style.overflow = 'hidden';
    
    // Initialize preloader
    initPreloader();
    
    // Populate dynamic content
    populateSkills();
    populateProjects();
    
    // Initialize event listeners
    initEventListeners();
    smoothScroll();
    
    // Initialize scroll position
    window.scrollTo(0, 0);
    
    // Handle scroll for navbar
    window.addEventListener('scroll', handleScroll);
    
    // Remove preloader after everything is loaded
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
            // Re-enable scroll
            document.body.style.overflow = 'auto';
        }, 500);
    });
}

// Start the application
document.addEventListener('DOMContentLoaded', init);
