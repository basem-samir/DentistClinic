document.addEventListener('DOMContentLoaded', () => {
    // 0. Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navUl = document.querySelector('nav ul');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navUl.classList.toggle('nav-active');
        });
    }

    // Close menu when a link is clicked
    const navLinksList = document.querySelectorAll('nav ul li a');
    navLinksList.forEach(link => {
        link.addEventListener('click', () => {
            if (navUl.classList.contains('nav-active')) {
                navUl.classList.remove('nav-active');
            }
        });
    });

    // 1. Sticky Navbar
    const nav = document.querySelector('nav');
    const headerHeight = document.querySelector('header').offsetHeight;

    window.addEventListener('scroll', () => {
        if (window.scrollY > headerHeight) {
            nav.classList.add('sticky');
        } else {
            nav.classList.remove('sticky');
        }
    });

    // 2. Scroll Spy (Active link highlighting)
    const sections = document.querySelectorAll('div[id]');
    const navLinks = document.querySelectorAll('nav ul li a');

    window.addEventListener('scroll', () => {
        let current = 'home';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });

        // Also check if we are at the very top
        if (window.scrollY < 100) {
            current = 'home';
        }

        navLinks.forEach(link => {
            link.parentElement.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.parentElement.classList.add('active');
            }
        });
    });

    // 3. Smooth Scrolling for Anchor Links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Adjust for sticky header
                const offset = nav.offsetHeight;
                const bodyRect = document.body.getBoundingClientRect().top;
                const elementRect = targetElement.getBoundingClientRect().top;
                const elementPosition = elementRect - bodyRect;
                const offsetPosition = elementPosition - offset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 4. Simple Form Validation for Booking
    const bookingForm = document.querySelector('.booking form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Basic validation
            const name = bookingForm.querySelector('input[name="user"]').value;
            const phone = bookingForm.querySelector('input[name="phone"]').value;
            const service = bookingForm.querySelector('select').value;
            
            if (name && phone && service !== 'select a service') {
                alert(`Thank you, ${name}! Your booking request for ${service} has been received. We will call you at ${phone} to confirm.`);
                bookingForm.reset();
            } else {
                alert('Please fill out all required fields and select a service.');
            }
        });
    }

    // Newsletter Validation
    const newsletterForm = document.querySelector('.contact .form form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = newsletterForm.querySelector('input[type="email"]').value;
            if (email) {
                alert('Thank you for subscribing to our newsletter!');
                newsletterForm.reset();
            }
        });
    }

    // Contact Form Validation
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = contactForm.querySelector('input[type="text"]').value;
            const email = contactForm.querySelector('input[type="email"]').value;
            if (name && email) {
                alert(`Thank you, ${name}! Your message has been sent successfully.`);
                contactForm.reset();
            }
        });
    }
});
