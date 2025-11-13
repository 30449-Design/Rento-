// ===================================
// RENTO - INTERACTIVE FUNCTIONALITY
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ===================================
    // SMOOTH SCROLLING FOR NAVIGATION
    // ===================================
    
    const navLinks = document.querySelectorAll('.nav-link, .footer-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Check if it's an anchor link
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    // Close mobile menu if open
                    const navLinksContainer = document.getElementById('navLinks');
                    navLinksContainer.classList.remove('active');
                    
                    // Smooth scroll to section
                    const navbarHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = targetSection.offsetTop - navbarHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Update active link
                    document.querySelectorAll('.nav-link').forEach(link => {
                        link.classList.remove('active');
                    });
                    this.classList.add('active');
                }
            }
        });
    });
    
    // ===================================
    // PROPERTY CARD FAVORITING
    // ===================================
    
    const favoriteIcons = document.querySelectorAll('.favorite-icon');
    
    favoriteIcons.forEach(icon => {
        icon.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            // Toggle active class
            this.classList.toggle('active');
            
            // Visual feedback
            if (this.classList.contains('active')) {
                console.log('Property added to favorites');
            } else {
                console.log('Property removed from favorites');
            }
        });
    });
    
    // ===================================
    // FILTER FUNCTIONALITY
    // ===================================

    const filterBtn = document.querySelector('.filter-btn');
    const filterInputs = document.querySelectorAll('.filter-input');

    if (filterBtn) {
        filterBtn.addEventListener('click', function(e) {
            e.preventDefault();

            // Get filter values
            const filters = {
                propertyType: filterInputs[0].value,
                bedrooms: filterInputs[1].value,
                priceRange: filterInputs[2].value,
                location: filterInputs[3].value
            };

            // Get all property cards
            const propertyCards = document.querySelectorAll('.property-card');

            propertyCards.forEach(card => {
                let showCard = true;

                // Property Type Filter
                if (filters.propertyType && filters.propertyType !== '') {
                    const address = card.querySelector('.property-address').textContent.toLowerCase();
                    const specs = card.querySelector('.property-specs').textContent.toLowerCase();

                    switch(filters.propertyType) {
                        case 'apartment':
                            if (!address.includes('apartment') && !specs.includes('bed')) showCard = false;
                            break;
                        case 'house':
                            if (!address.includes('house') && !specs.includes('bed')) showCard = false;
                            break;
                        case 'studio':
                            if (!specs.includes('bedsitter')) showCard = false;
                            break;
                        case 'bedsitter':
                            if (!specs.includes('bedsitter')) showCard = false;
                            break;
                    }
                }

                // Bedrooms Filter
                if (filters.bedrooms && filters.bedrooms !== '' && showCard) {
                    const specs = card.querySelector('.property-specs').textContent;

                    switch(filters.bedrooms) {
                        case 'bedsitter':
                            if (!specs.includes('Bedsitter')) showCard = false;
                            break;
                        case '1':
                            if (!specs.includes('1 Bed')) showCard = false;
                            break;
                        case '2':
                            if (!specs.includes('2 Beds')) showCard = false;
                            break;
                        case '3':
                            if (!specs.includes('3 Beds')) showCard = false;
                            break;
                    }
                }

                // Price Range Filter
                if (filters.priceRange && filters.priceRange !== '' && showCard) {
                    const priceText = card.querySelector('.property-price').textContent;
                    const price = parseInt(priceText.replace(/[^\d]/g, ''));

                    switch(filters.priceRange) {
                        case '0-10000':
                            if (price > 10000) showCard = false;
                            break;
                        case '10000-20000':
                            if (price < 10000 || price > 20000) showCard = false;
                            break;
                        case '20000-30000':
                            if (price < 20000 || price > 30000) showCard = false;
                            break;
                        case '30000-50000':
                            if (price < 30000 || price > 50000) showCard = false;
                            break;
                        case '50000+':
                            if (price < 50000) showCard = false;
                            break;
                    }
                }

                // Location Filter
                if (filters.location && filters.location !== '' && showCard) {
                    const address = card.querySelector('.property-address').textContent.toLowerCase();

                    switch(filters.location) {
                        case 'embu-town':
                            if (!address.includes('embu town') && !address.includes('kenyatta road')) showCard = false;
                            break;
                        case 'kangaru':
                            if (!address.includes('kangaru')) showCard = false;
                            break;
                        case 'manyatta':
                            if (!address.includes('manyatta')) showCard = false;
                            break;
                        case 'kigari':
                            if (!address.includes('kigari')) showCard = false;
                            break;
                        case 'runyenjes':
                            if (!address.includes('runyenjes')) showCard = false;
                            break;
                    }
                }

                // Show/hide card
                card.style.display = showCard ? 'block' : 'none';
            });

            // Update results count
            const visibleCards = document.querySelectorAll('.property-card[style*="display: block"], .property-card:not([style*="display"])');
            console.log(`Showing ${visibleCards.length} properties`);
        });
    }

    // Reset filters when page loads
    window.addEventListener('load', function() {
        const filterBtn = document.querySelector('.filter-btn');
        if (filterBtn) {
            filterBtn.click(); // Trigger initial filter to show all
        }
    });
    
    // ===================================
    // RESPONSIVE HAMBURGER MENU
    // ===================================
    
    const hamburger = document.getElementById('hamburger');
    const navLinksContainer = document.getElementById('navLinks');
    
    hamburger.addEventListener('click', function() {
        navLinksContainer.classList.toggle('active');
        
        // Animate hamburger icon
        this.classList.toggle('active');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navLinksContainer.contains(e.target)) {
            navLinksContainer.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
    
    // ===================================
    // VIEW DETAILS BUTTON FUNCTIONALITY
    // ===================================

    const viewDetailsButtons = document.querySelectorAll('.view-details-btn');

    viewDetailsButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // If it's already a link, let it navigate normally
            if (this.tagName === 'A') {
                return;
            }

            // Otherwise, navigate to property details page
            e.preventDefault();
            const propertyCard = this.closest('.property-card');
            const price = propertyCard.querySelector('.property-price').textContent;
            const address = propertyCard.querySelector('.property-address').textContent;

            console.log('Viewing details for:', { price, address });
            window.location.href = 'property-details.html';
        });
    });

    // ===================================
    // PROPERTY DETAILS PAGE - IMAGE GALLERY
    // ===================================

    const thumbnails = document.querySelectorAll('.thumbnail');
    const mainImage = document.getElementById('mainImage');

    if (thumbnails.length > 0 && mainImage) {
        thumbnails.forEach(thumbnail => {
            thumbnail.addEventListener('click', function() {
                // Remove active class from all thumbnails
                thumbnails.forEach(t => t.classList.remove('active'));

                // Add active class to clicked thumbnail
                this.classList.add('active');

                // Update main image
                mainImage.src = this.src.replace('w=300&h=200', 'w=1200&h=800');
            });
        });
    }

    // ===================================
    // LARGE FAVORITE ICON (PROPERTY DETAILS)
    // ===================================

    const largeFavoriteIcon = document.querySelector('.favorite-icon-large');

    if (largeFavoriteIcon) {
        largeFavoriteIcon.addEventListener('click', function() {
            this.classList.toggle('active');

            if (this.classList.contains('active')) {
                console.log('Property added to favorites');
            } else {
                console.log('Property removed from favorites');
            }
        });
    }
    
    // ===================================
    // NEWSLETTER FORM SUBMISSION
    // ===================================
    
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('.newsletter-input');
            const email = emailInput.value;
            
            console.log('Newsletter subscription:', email);
            alert(`Thank you for subscribing with ${email}!`);
            
            // Clear input
            emailInput.value = '';
        });
    }
    
    // ===================================
    // SCROLL EFFECTS
    // ===================================
    
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    });
    
});

