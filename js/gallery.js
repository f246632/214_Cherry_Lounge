/**
 * Cherry Lounge - Gallery & Lightbox
 * Image gallery with lightbox functionality
 */

(function() {
    'use strict';

    // ===================================
    // Gallery Configuration
    // ===================================
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');

    let currentImageIndex = 0;
    const images = [];

    // Collect all gallery images
    galleryItems.forEach((item, index) => {
        const img = item.querySelector('img');
        if (img) {
            images.push({
                src: img.src,
                alt: img.alt || `Cherry Lounge Image ${index + 1}`,
                index: index
            });
            item.setAttribute('data-index', index);
        }
    });

    // ===================================
    // Open Lightbox
    // ===================================
    function openLightbox(index) {
        if (!images[index]) return;

        currentImageIndex = index;
        const imageData = images[index];

        lightboxImage.src = imageData.src;
        lightboxImage.alt = imageData.alt;
        lightboxCaption.textContent = imageData.alt;

        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Preload adjacent images for smooth navigation
        preloadAdjacentImages(index);

        // Focus management
        lightboxClose.focus();
    }

    // ===================================
    // Close Lightbox
    // ===================================
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';

        // Return focus to clicked gallery item
        const clickedItem = document.querySelector(`.gallery-item[data-index="${currentImageIndex}"]`);
        if (clickedItem) {
            clickedItem.focus();
        }
    }

    // ===================================
    // Navigate Lightbox
    // ===================================
    function showNextImage() {
        currentImageIndex = (currentImageIndex + 1) % images.length;
        updateLightboxImage();
    }

    function showPrevImage() {
        currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
        updateLightboxImage();
    }

    function updateLightboxImage() {
        const imageData = images[currentImageIndex];

        // Fade out
        lightboxImage.style.opacity = '0';

        setTimeout(() => {
            lightboxImage.src = imageData.src;
            lightboxImage.alt = imageData.alt;
            lightboxCaption.textContent = imageData.alt;

            // Fade in
            lightboxImage.style.opacity = '1';

            // Preload adjacent images
            preloadAdjacentImages(currentImageIndex);
        }, 150);
    }

    // ===================================
    // Preload Images
    // ===================================
    function preloadAdjacentImages(index) {
        const prevIndex = (index - 1 + images.length) % images.length;
        const nextIndex = (index + 1) % images.length;

        [prevIndex, nextIndex].forEach(i => {
            const img = new Image();
            img.src = images[i].src;
        });
    }

    // ===================================
    // Event Listeners - Gallery Items
    // ===================================
    galleryItems.forEach(item => {
        // Click event
        item.addEventListener('click', () => {
            const index = parseInt(item.getAttribute('data-index'));
            openLightbox(index);
        });

        // Keyboard navigation
        item.setAttribute('tabindex', '0');
        item.setAttribute('role', 'button');
        item.setAttribute('aria-label', `View image: ${item.querySelector('img')?.alt || 'Gallery image'}`);

        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const index = parseInt(item.getAttribute('data-index'));
                openLightbox(index);
            }
        });
    });

    // ===================================
    // Event Listeners - Lightbox Controls
    // ===================================
    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', (e) => {
            e.stopPropagation();
            showPrevImage();
        });
    }

    if (lightboxNext) {
        lightboxNext.addEventListener('click', (e) => {
            e.stopPropagation();
            showNextImage();
        });
    }

    // Close on background click
    lightbox?.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // ===================================
    // Keyboard Navigation
    // ===================================
    document.addEventListener('keydown', (e) => {
        if (!lightbox?.classList.contains('active')) return;

        switch(e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowLeft':
                e.preventDefault();
                showPrevImage();
                break;
            case 'ArrowRight':
                e.preventDefault();
                showNextImage();
                break;
        }
    });

    // ===================================
    // Touch Swipe Support
    // ===================================
    let touchStartX = 0;
    let touchEndX = 0;

    lightbox?.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightbox?.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - next image
                showNextImage();
            } else {
                // Swipe right - previous image
                showPrevImage();
            }
        }
    }

    // ===================================
    // Focus Trap in Lightbox
    // ===================================
    const focusableElements = [lightboxClose, lightboxPrev, lightboxNext].filter(el => el);

    lightbox?.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;

        if (e.key === 'Tab') {
            e.preventDefault();

            const currentIndex = focusableElements.indexOf(document.activeElement);
            let nextIndex;

            if (e.shiftKey) {
                // Shift + Tab - go backwards
                nextIndex = currentIndex - 1;
                if (nextIndex < 0) nextIndex = focusableElements.length - 1;
            } else {
                // Tab - go forwards
                nextIndex = currentIndex + 1;
                if (nextIndex >= focusableElements.length) nextIndex = 0;
            }

            focusableElements[nextIndex]?.focus();
        }
    });

    // ===================================
    // Image Loading Optimization
    // ===================================
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target.querySelector('img');
                if (img && img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(entry.target);
            }
        });
    }, {
        rootMargin: '50px'
    });

    galleryItems.forEach(item => {
        imageObserver.observe(item);
    });

    // ===================================
    // Gallery Animation on Scroll
    // ===================================
    const galleryAnimationObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '0';
                    entry.target.style.transform = 'translateY(30px)';
                    entry.target.style.transition = 'all 0.5s ease';

                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, 50);
                }, index * 100);

                galleryAnimationObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    galleryItems.forEach(item => {
        galleryAnimationObserver.observe(item);
    });

    // ===================================
    // Lightbox Image Transition
    // ===================================
    lightboxImage.style.transition = 'opacity 0.3s ease';

    // ===================================
    // Error Handling
    // ===================================
    lightboxImage?.addEventListener('error', () => {
        lightboxCaption.textContent = 'Fehler beim Laden des Bildes';
        console.error('Failed to load image:', lightboxImage.src);
    });

    // ===================================
    // Accessibility: Announce Image Changes
    // ===================================
    const createLiveRegion = () => {
        const liveRegion = document.createElement('div');
        liveRegion.setAttribute('aria-live', 'polite');
        liveRegion.setAttribute('aria-atomic', 'true');
        liveRegion.className = 'sr-only';
        liveRegion.style.cssText = `
            position: absolute;
            left: -10000px;
            width: 1px;
            height: 1px;
            overflow: hidden;
        `;
        document.body.appendChild(liveRegion);
        return liveRegion;
    };

    const liveRegion = createLiveRegion();

    function announceImageChange() {
        liveRegion.textContent = `Image ${currentImageIndex + 1} of ${images.length}: ${images[currentImageIndex].alt}`;
    }

    // Update announcements when navigating
    const originalShowNext = showNextImage;
    const originalShowPrev = showPrevImage;

    showNextImage = function() {
        originalShowNext();
        announceImageChange();
    };

    showPrevImage = function() {
        originalShowPrev();
        announceImageChange();
    };

    // ===================================
    // Console Message
    // ===================================
    console.log(`%c📸 Gallery initialized with ${images.length} images`, 'color: #D4AF37; font-weight: bold;');

})();