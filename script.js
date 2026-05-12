document.addEventListener('DOMContentLoaded', () => {
    // 1. Page Load Animation
    const loader = document.createElement('div');
    loader.className = 'page-loader';
    document.body.appendChild(loader);
    
    setTimeout(() => {
        loader.classList.add('hidden');
        setTimeout(() => loader.remove(), 500);
    }, 300);

    // 2. Navbar Scroll Effect
    const navbar = document.querySelector('.top-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Scroll Reveal Animation using IntersectionObserver
    const revealElements = document.querySelectorAll('.reveal, .reveal-up, .reveal-left, .reveal-right, .reveal-scale');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // Staggered children if it has data-stagger
                if (entry.target.hasAttribute('data-stagger')) {
                    const children = entry.target.children;
                    Array.from(children).forEach((child, index) => {
                        setTimeout(() => {
                            child.classList.add('active', 'reveal-up');
                        }, index * 100);
                    });
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // 4. Animated Counters
    const counters = document.querySelectorAll('.counter-value');
    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalValue = parseInt(target.getAttribute('data-target'));
                const duration = 2000;
                const step = finalValue / (duration / 16);
                let current = 0;
                
                const updateCounter = () => {
                    current += step;
                    if (current < finalValue) {
                        target.innerText = Math.ceil(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        target.innerText = finalValue + (target.getAttribute('data-suffix') || '');
                    }
                };
                
                updateCounter();
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));

    // 5. Testimonial Slider
    const testimonialTrack = document.querySelector('.testimonial-track');
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const testimonialContainer = document.querySelector('.testimonial-track-container');
    const dotsContainer = document.querySelector('.testimonial-dots');

    if (testimonialTrack && testimonialCards.length > 0 && testimonialContainer) {
        let currentIndex = 0;
        let autoSlideId = null;
        let dots = [];

        if (dotsContainer) {
            testimonialCards.forEach((_, index) => {
                const dot = document.createElement('button');
                dot.className = 'w-2.5 h-2.5 rounded-full bg-outline-variant transition-colors';
                dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
                dot.addEventListener('click', () => {
                    currentIndex = index;
                    updateSlide();
                    stopAutoSlide();
                    startAutoSlide();
                });
                dotsContainer.appendChild(dot);
                dots.push(dot);
            });
        }

        const getGap = () => {
            const styles = window.getComputedStyle(testimonialTrack);
            let gap = parseFloat(styles.columnGap);
            if (isNaN(gap)) gap = parseFloat(styles.gap);
            if (isNaN(gap)) gap = window.innerWidth <= 767 ? 16 : 32;
            return gap;
        };

        const updateSlide = () => {
            const card = testimonialCards[currentIndex];
            // Use offsetWidth to get unscaled flex-basis width, fallback to getBoundingClientRect
            const cardWidth = card.offsetWidth || card.getBoundingClientRect().width || 440;
            const containerWidth = testimonialContainer.offsetWidth || testimonialContainer.getBoundingClientRect().width;
            const gap = getGap();
            
            const offset = currentIndex * (cardWidth + gap);
            const center = (containerWidth - cardWidth) / 2;
            
            // Apply translation and check if it's working
            testimonialTrack.style.transform = `translate3d(${center - offset}px, 0, 0)`;

            testimonialCards.forEach((item, index) => {
                item.classList.toggle('active', index === currentIndex);
            });
            
            dots.forEach((dot, index) => {
                if (index === currentIndex) {
                    dot.classList.remove('bg-outline-variant');
                    dot.classList.add('bg-aura-gold');
                } else {
                    dot.classList.remove('bg-aura-gold');
                    dot.classList.add('bg-outline-variant');
                }
            });
        };

        const nextSlide = () => {
            currentIndex = (currentIndex + 1) % testimonialCards.length;
            updateSlide();
        };

        const startAutoSlide = () => {
            if (autoSlideId) return;
            autoSlideId = setInterval(nextSlide, 5000);
        };

        const stopAutoSlide = () => {
            if (!autoSlideId) return;
            clearInterval(autoSlideId);
            autoSlideId = null;
        };

        updateSlide();
        startAutoSlide();

        let touchStartX = 0;
        let touchEndX = 0;

        const handleSwipe = () => {
            const swipeDistance = touchStartX - touchEndX;
            if (Math.abs(swipeDistance) > 50) { 
                stopAutoSlide();
                if (swipeDistance > 0) {
                    currentIndex = (currentIndex + 1) % testimonialCards.length;
                } else {
                    currentIndex = (currentIndex - 1 + testimonialCards.length) % testimonialCards.length;
                }
                updateSlide();
                startAutoSlide();
            }
        };

        testimonialContainer.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        testimonialContainer.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });

        window.addEventListener('resize', updateSlide);
        testimonialContainer.addEventListener('mouseenter', stopAutoSlide);
        testimonialContainer.addEventListener('mouseleave', startAutoSlide);
    }

    // 6. Products Filter
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');

    if (filterBtns.length > 0 && productCards.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all
                filterBtns.forEach(b => b.classList.remove('active', 'bg-aura-gold', 'text-white'));
                filterBtns.forEach(b => b.classList.add('bg-white', 'text-primary'));
                
                // Add active to clicked
                btn.classList.remove('bg-white', 'text-primary');
                btn.classList.add('active', 'bg-aura-gold', 'text-white');

                const filterValue = btn.getAttribute('data-filter');

                productCards.forEach(card => {
                    if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 50);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    // 7. Mobile Menu Toggle
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('hidden');
            navLinks.classList.toggle('flex');
            navLinks.classList.toggle('flex-col');
            navLinks.classList.toggle('absolute');
            navLinks.classList.toggle('top-full');
            navLinks.classList.toggle('left-0');
            navLinks.classList.toggle('w-full');
            navLinks.classList.toggle('bg-white');
            navLinks.classList.toggle('p-6');
            navLinks.classList.toggle('shadow-lg');
        });
    }

    // 8. FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    if (faqItems.length > 0) {
        faqItems.forEach(item => {
            const btn = item.querySelector('.faq-btn');
            const content = item.querySelector('.faq-content');
            const icon = item.querySelector('.faq-icon');
            
            btn.addEventListener('click', () => {
                const isOpen = content.style.maxHeight;
                
                // Close all
                document.querySelectorAll('.faq-content').forEach(c => c.style.maxHeight = null);
                document.querySelectorAll('.faq-icon').forEach(i => i.style.transform = 'rotate(0deg)');
                
                if (!isOpen) {
                    content.style.maxHeight = content.scrollHeight + "px";
                    icon.style.transform = 'rotate(180deg)';
                }
            });
        });
    }
});

// Testimonial & Marquee from existing script...
document.addEventListener('DOMContentLoaded', () => {
    // Brand Marquee
    const brandRows = document.querySelectorAll('[data-brand-marquee] .brand-row');
    if(brandRows.length > 0) {
        const brandImages = Array.from({ length: 36 }, (_, index) => `assets/brand (${index + 1}).webp`);
        // Fallback placeholders if images don't exist
        const fallbackImage = 'https://placehold.co/200x100/F8F5F0/B68D40?text=Brand';
        
        const states = [];
        brandRows.forEach((row, rowIndex) => {
            const track = row.querySelector('.brand-track');
            
            const appendImages = () => {
                const offset = (rowIndex * 12) % brandImages.length;
                const orderedImages = brandImages.slice(offset).concat(brandImages.slice(0, offset));
                orderedImages.forEach((src) => {
                    const item = document.createElement('div');
                    item.className = 'brand-card';
                    const image = document.createElement('img');
                    image.src = src;
                    image.onerror = () => { image.src = fallbackImage; };
                    image.alt = 'Trusted brand logo';
                    image.loading = 'lazy';
                    item.appendChild(image);
                    track.appendChild(item);
                });
            };
            appendImages();
            appendImages(); // Double for seamless loop

            states.push({
                row, track,
                direction: row.dataset.direction === 'right' ? 1 : -1,
                offset: 0, paused: false, width: 0
            });

            row.addEventListener('mouseenter', () => states[rowIndex].paused = true);
            row.addEventListener('mouseleave', () => states[rowIndex].paused = false);
        });

        const tick = (timestamp) => {
            if (!tick.lastTime) tick.lastTime = timestamp;
            const delta = timestamp - tick.lastTime;
            tick.lastTime = timestamp;

            states.forEach(state => {
                if (!state.width) state.width = state.track.scrollWidth / 2;
                if (state.paused) return;

                const speed = 0.05 * delta;
                state.offset += state.direction * speed;

                if (state.direction === -1 && state.offset <= -state.width) state.offset += state.width;
                if (state.direction === 1 && state.offset >= 0) state.offset -= state.width;

                state.track.style.transform = `translateX(${state.offset}px)`;
            });
            requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }
});
