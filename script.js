// Smooth scroll behavior
document.addEventListener('DOMContentLoaded', function() {
    // Add smooth scrolling to any anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Sequential text animation for hero section
    const introText = document.querySelector('.intro-text');
    const titleMarketing = document.querySelector('.title-word.web');
    const titleSpecialist = document.querySelector('.title-word.designer');
    const description = document.querySelector('.description');
    
    // Step 1: Intro text appears first
    setTimeout(() => {
        introText.style.opacity = '0';
        introText.style.transition = 'opacity 0.8s ease';
        setTimeout(() => {
            introText.style.opacity = '1';
        }, 100);
    }, 300);

    // Step 2: Marketing text appears
    setTimeout(() => {
        titleMarketing.classList.add('animate');
    }, 800);

    // Step 3: Specialist text appears (right after marketing)
    setTimeout(() => {
        titleSpecialist.classList.add('animate');
    }, 1400);

    // Step 4: Description text appears
    setTimeout(() => {
        description.style.opacity = '0';
        description.style.transition = 'opacity 0.8s ease';
        setTimeout(() => {
            description.style.opacity = '1';
        }, 100);
    }, 2000);

    // Step 5: Highlight text becomes bold
    setTimeout(() => {
        description.classList.add('animate');
    }, 2800);

    // Step 6: Marketing circles appear last (after all text animations)
    setTimeout(() => {
        titleMarketing.classList.add('show-circles');
    }, 3600);

    // Scroll-based animation observer
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    // Animate services section (My strengths) - appears first
    const servicesSection = document.querySelector('.services');
    const servicesTitle = servicesSection ? servicesSection.querySelector('.section-title') : null;
    const servicesObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Animate section title first
                if (servicesTitle) {
                    setTimeout(() => {
                        servicesTitle.classList.add('visible');
                    }, 100);
                    
                    // Add highlight after title appears
                    setTimeout(() => {
                        servicesTitle.classList.add('show-highlight');
                    }, 800);
                }
                
                // Animate service pills sequentially after title
                const servicePills = entry.target.querySelectorAll('.service-pill');
                servicePills.forEach((pill, index) => {
                    setTimeout(() => {
                        pill.classList.add('visible');
                    }, 1000 + index * 100);
                });
                
                servicesObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    if (servicesSection) {
        servicesObserver.observe(servicesSection);
    }

    // Animate work-process section (My Toolkit) - appears after services
    const workProcessSection = document.querySelector('.work-process');
    const workProcessTitle = workProcessSection ? workProcessSection.querySelector('.section-title') : null;
    const workProcessObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Wait a bit to ensure services section has appeared first
                setTimeout(() => {
                    // Animate section title first
                    if (workProcessTitle) {
                        workProcessTitle.classList.add('visible');
                        
                        // Add highlight after title appears
                        setTimeout(() => {
                            workProcessTitle.classList.add('show-highlight');
                        }, 600);
                    }
                    
                    // Animate process cards sequentially after title
                    const processCards = entry.target.querySelectorAll('.process-card');
                    processCards.forEach((card, index) => {
                        setTimeout(() => {
                            card.classList.add('visible');
                        }, 1000 + index * 200);
                    });
                }, 300);
                
                workProcessObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    if (workProcessSection) {
        workProcessObserver.observe(workProcessSection);
    }
});
