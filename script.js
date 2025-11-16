// EventHub Community - Custom JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize tooltips
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Event filtering functionality (for events.html)
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const dateFilter = document.getElementById('dateFilter');
    const clearFiltersBtn = document.getElementById('clearFilters');
    const eventsGrid = document.getElementById('eventsGrid');

    if (searchInput && categoryFilter && dateFilter) {
        function filterEvents() {
            const searchTerm = searchInput.value.toLowerCase();
            const selectedCategory = categoryFilter.value;
            const selectedDate = dateFilter.value;

            const eventItems = document.querySelectorAll('.event-item');

            eventItems.forEach(item => {
                const title = item.querySelector('.card-title').textContent.toLowerCase();
                const category = item.getAttribute('data-category');
                const date = item.getAttribute('data-date');

                let showItem = true;

                // Search filter
                if (searchTerm && !title.includes(searchTerm)) {
                    showItem = false;
                }

                // Category filter
                if (selectedCategory && category !== selectedCategory) {
                    showItem = false;
                }

                // Date filter
                if (selectedDate) {
                    const today = new Date();
                    const itemDate = new Date(date);
                    const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
                    const monthFromNow = new Date(today.getFullYear(), today.getMonth() + 1, today.getDate());

                    switch(selectedDate) {
                        case 'today':
                            if (itemDate.toDateString() !== today.toDateString()) {
                                showItem = false;
                            }
                            break;
                        case 'week':
                            if (itemDate > weekFromNow) {
                                showItem = false;
                            }
                            break;
                        case 'month':
                            if (itemDate > monthFromNow) {
                                showItem = false;
                            }
                            break;
                    }
                }

                item.style.display = showItem ? 'block' : 'none';
            });
        }

        searchInput.addEventListener('input', filterEvents);
        categoryFilter.addEventListener('change', filterEvents);
        dateFilter.addEventListener('change', filterEvents);

        if (clearFiltersBtn) {
            clearFiltersBtn.addEventListener('click', function() {
                searchInput.value = '';
                categoryFilter.value = '';
                dateFilter.value = '';
                filterEvents();
            });
        }
    }

    // Event form submission (for contact.html)
    const eventForm = document.getElementById('eventForm');
    if (eventForm) {
        eventForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Basic form validation
            const requiredFields = eventForm.querySelectorAll('[required]');
            let isValid = true;

            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    field.classList.add('is-invalid');
                    isValid = false;
                } else {
                    field.classList.remove('is-invalid');
                }
            });

            if (isValid) {
                // Show success modal
                const successModal = new bootstrap.Modal(document.getElementById('successModal'));
                successModal.show();

                // Reset form
                eventForm.reset();
            }
        });
    }

    // Load more events functionality (for events.html)
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            // Simulate loading more events
            const newEvents = [
                {
                    title: 'Photography Workshop',
                    date: 'July 25, 2024',
                    location: 'Art Studio',
                    category: 'arts',
                    image: 'https://via.placeholder.com/400x250/9b59b6/ffffff?text=Photography+Workshop',
                    description: 'Learn the basics of digital photography and editing techniques.'
                },
                {
                    title: 'Farmers Market',
                    date: 'August 1, 2024',
                    location: 'Town Square',
                    category: 'food',
                    image: 'https://via.placeholder.com/400x250/27ae60/ffffff?text=Farmers+Market',
                    description: 'Support local farmers and enjoy fresh produce, artisanal goods, and live music.'
                }
            ];

            const eventsGrid = document.getElementById('eventsGrid');

            newEvents.forEach(event => {
                const eventHTML = `
                    <div class="col-lg-4 col-md-6 mb-4 event-item" data-category="${event.category}" data-date="${event.date.replace(/\//g, '-')}" style="display: none;">
                        <div class="card event-card h-100">
                            <img src="${event.image}" class="card-img-top" alt="${event.title}">
                            <div class="card-body d-flex flex-column">
                                <h5 class="card-title">${event.title}</h5>
                                <p class="card-text mb-1"><i class="fas fa-calendar me-2"></i>${event.date}</p>
                                <p class="card-text mb-1"><i class="fas fa-map-marker-alt me-2"></i>${event.location}</p>
                                <p class="card-text mb-1"><i class="fas fa-users me-2"></i>Free Event</p>
                                <p class="card-text flex-grow-1">${event.description}</p>
                                <div class="mt-auto">
                                    <button class="btn btn-event me-2">
                                        <i class="fas fa-info-circle me-1"></i>Details
                                    </button>
                                    <button class="btn btn-outline-primary">
                                        <i class="fas fa-heart me-1"></i>Save
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                eventsGrid.insertAdjacentHTML('beforeend', eventHTML);
            });

            // Animate new events in
            setTimeout(() => {
                const newEventItems = eventsGrid.querySelectorAll('.event-item[style*="display: none"]');
                newEventItems.forEach(item => {
                    item.style.display = 'block';
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(20px)';
                    item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';

                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 100);
                });
            }, 100);
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('navbar-scrolled');
            } else {
                navbar.classList.remove('navbar-scrolled');
            }
        });
    }

    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.card, .testimonial-card, .feature-icon').forEach(el => {
        observer.observe(el);
    });

    // Add loading animation class
    document.querySelectorAll('.card, .testimonial-card').forEach(card => {
        card.classList.add('fade-in');
    });
});

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    .navbar-scrolled {
        background-color: rgba(0, 0, 0, 0.9) !important;
        transition: background-color 0.3s ease;
    }

    .fade-in {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }

    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }

    .event-item {
        transition: all 0.3s ease;
    }

    .is-invalid {
        border-color: #dc3545;
    }

    .is-invalid:focus {
        border-color: #dc3545;
        box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.25);
    }
`;
document.head.appendChild(style);
