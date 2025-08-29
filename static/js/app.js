// Flask Blog Application JavaScript
class BlogApp {
    constructor() {
        this.analytics = {
            pageViews: 0,
            sectionViews: {},
            interactions: 0
        };
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadAnalytics();
        this.setupIntersectionObserver();
        this.setupPerformanceMonitoring();
        this.showNewsletterAfterDelay();
    }

    setupEventListeners() {
        // Mobile navigation
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        if (hamburger && navMenu) {
            hamburger.addEventListener('click', () => {
                hamburger.classList.toggle('active');
                navMenu.classList.toggle('active');
                this.trackInteraction('mobile_menu_toggle');
            });
        }

        // Navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    const headerOffset = 70;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu
                    hamburger?.classList.remove('active');
                    navMenu?.classList.remove('active');
                    
                    this.trackInteraction('navigation_click', { target: anchor.getAttribute('href') });
                }
            });
        });

        // Search functionality
        this.setupSearch();

        // Newsletter form
        this.setupNewsletter();

        // Performance dashboard
        this.setupPerformanceDashboard();

        // Back to top button
        this.setupBackToTop();

        // Reading progress
        this.setupReadingProgress();

        // Card interactions
        this.setupCardInteractions();

        // Header background on scroll
        this.setupHeaderScroll();
    }

    setupSearch() {
        const searchInput = document.getElementById('searchInput');
        const searchModal = document.getElementById('searchModal');
        const closeSearch = document.querySelector('.close-search');
        const searchResults = document.getElementById('searchResults');

        if (searchInput) {
            searchInput.addEventListener('input', async (e) => {
                const query = e.target.value.trim();
                if (query.length > 2) {
                    try {
                        const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
                        const data = await response.json();
                        this.displaySearchResults(data.results, searchResults);
                        searchModal.style.display = 'block';
                        this.trackInteraction('search', { query, results_count: data.count });
                    } catch (error) {
                        console.error('Search error:', error);
                    }
                } else if (query.length === 0) {
                    searchModal.style.display = 'none';
                }
            });

            searchInput.addEventListener('focus', () => {
                if (searchInput.value.trim().length > 2) {
                    searchModal.style.display = 'block';
                }
            });
        }

        if (closeSearch) {
            closeSearch.addEventListener('click', () => {
                searchModal.style.display = 'none';
            });
        }

        // Close modal when clicking outside
        if (searchModal) {
            searchModal.addEventListener('click', (e) => {
                if (e.target === searchModal) {
                    searchModal.style.display = 'none';
                }
            });
        }
    }

    displaySearchResults(results, container) {
        if (!container) return;

        if (results.length === 0) {
            container.innerHTML = '<p style="text-align: center; color: #64748b;">No results found.</p>';
            return;
        }

        const resultsHTML = results.map(result => `
            <div class="search-result-item" onclick="blogApp.scrollToSection('${result.type}')">
                <div class="search-result-title">${result.title}</div>
                ${result.category ? `<div class="search-result-category">${result.category}</div>` : ''}
                <div class="search-result-description">${result.description}</div>
            </div>
        `).join('');

        container.innerHTML = resultsHTML;
    }

    scrollToSection(type) {
        const sectionMap = {
            'trend': '#trends',
            'technology': '#technologies',
            'practice': '#practices'
        };

        const targetSection = sectionMap[type];
        if (targetSection) {
            const element = document.querySelector(targetSection);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
                document.getElementById('searchModal').style.display = 'none';
                this.trackInteraction('search_result_click', { type });
            }
        }
    }

    setupNewsletter() {
        const newsletterForm = document.getElementById('newsletterForm');
        const newsletterModal = document.getElementById('newsletterModal');
        const closeNewsletter = document.querySelector('.close-newsletter');
        const newsletterMessage = document.getElementById('newsletterMessage');

        if (newsletterForm) {
            newsletterForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                const email = document.getElementById('emailInput').value;

                try {
                    const response = await fetch('/api/newsletter', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ email })
                    });

                    const data = await response.json();
                    
                    newsletterMessage.textContent = data.message;
                    newsletterMessage.className = data.status === 'success' ? 'success' : 'error';
                    newsletterMessage.style.display = 'block';

                    if (data.status === 'success') {
                        newsletterForm.reset();
                        setTimeout(() => {
                            newsletterModal.style.display = 'none';
                        }, 2000);
                    }

                    this.trackInteraction('newsletter_signup', { email, status: data.status });
                } catch (error) {
                    console.error('Newsletter signup error:', error);
                    newsletterMessage.textContent = 'An error occurred. Please try again.';
                    newsletterMessage.className = 'error';
                    newsletterMessage.style.display = 'block';
                }
            });
        }

        if (closeNewsletter) {
            closeNewsletter.addEventListener('click', () => {
                newsletterModal.style.display = 'none';
                this.trackInteraction('newsletter_close');
            });
        }

        // Close modal when clicking outside
        if (newsletterModal) {
            newsletterModal.addEventListener('click', (e) => {
                if (e.target === newsletterModal) {
                    newsletterModal.style.display = 'none';
                }
            });
        }
    }

    setupPerformanceDashboard() {
        const performanceToggle = document.getElementById('performanceToggle');
        const performanceContent = document.querySelector('.performance-content');
        const performanceMetrics = document.getElementById('performanceMetrics');

        if (performanceToggle) {
            performanceToggle.addEventListener('click', async () => {
                performanceContent.classList.toggle('active');
                
                if (performanceContent.classList.contains('active')) {
                    await this.loadPerformanceMetrics();
                    this.trackInteraction('performance_dashboard_open');
                }
            });
        }

        // Close dashboard when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.performance-dashboard')) {
                performanceContent?.classList.remove('active');
            }
        });
    }

    async loadPerformanceMetrics() {
        try {
            const response = await fetch('/api/performance');
            const metrics = await response.json();
            
            const metricsHTML = Object.entries(metrics)
                .filter(([key]) => key !== 'timestamp')
                .map(([key, value]) => `
                    <div class="performance-metric">
                        <span class="performance-metric-label">${this.formatMetricLabel(key)}:</span>
                        <span class="performance-metric-value">${this.formatMetricValue(key, value)}</span>
                    </div>
                `).join('');

            document.getElementById('performanceMetrics').innerHTML = metricsHTML;
        } catch (error) {
            console.error('Performance metrics error:', error);
        }
    }

    formatMetricLabel(key) {
        return key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    }

    formatMetricValue(key, value) {
        if (key.includes('time') || key.includes('paint')) {
            return `${value}s`;
        } else if (key.includes('delay')) {
            return `${value}ms`;
        } else if (key.includes('shift')) {
            return value.toFixed(3);
        }
        return value;
    }

    setupBackToTop() {
        const backToTop = document.getElementById('backToTop');
        
        if (backToTop) {
            backToTop.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                this.trackInteraction('back_to_top');
            });

            window.addEventListener('scroll', () => {
                if (window.pageYOffset > 300) {
                    backToTop.classList.add('visible');
                } else {
                    backToTop.classList.remove('visible');
                }
            });
        }
    }

    setupReadingProgress() {
        const progressBar = document.getElementById('readingProgress');
        
        if (progressBar) {
            window.addEventListener('scroll', () => {
                const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
                const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
                const scrolled = (winScroll / height) * 100;
                progressBar.style.width = scrolled + '%';
            });
        }
    }

    setupCardInteractions() {
        // Track card clicks and hovers
        document.querySelectorAll('.blog-card, .tech-item, .practice-category').forEach(card => {
            card.addEventListener('click', () => {
                const section = card.getAttribute('data-section');
                if (section) {
                    this.trackSectionView(section);
                }
                this.trackInteraction('card_click', { section });
            });

            card.addEventListener('mouseenter', () => {
                this.trackInteraction('card_hover', { 
                    section: card.getAttribute('data-section') 
                });
            });
        });
    }

    setupHeaderScroll() {
        const header = document.querySelector('.header');
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                header.style.background = 'rgba(255, 255, 255, 0.95)';
                header.style.backdropFilter = 'blur(10px)';
            } else {
                header.style.background = '#fff';
                header.style.backdropFilter = 'none';
            }
        });
    }

    setupIntersectionObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    
                    // Track section views
                    const section = entry.target.getAttribute('data-section');
                    if (section) {
                        this.trackSectionView(section);
                    }
                }
            });
        }, observerOptions);

        // Observe animated elements
        document.querySelectorAll('.blog-card, .tech-item, .practice-category, .method-step').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
            observer.observe(el);
        });

        // Counter animation for stats
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counters = entry.target.querySelectorAll('.counter');
                    counters.forEach(counter => {
                        this.animateCounter(counter);
                    });
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        const statsSection = document.querySelector('.stats');
        if (statsSection) {
            statsObserver.observe(statsSection);
        }
    }

    animateCounter(element) {
        const target = parseInt(element.getAttribute('data-target'));
        const suffix = element.textContent.includes('K') ? 'K' : '';
        let current = 0;
        const increment = target / 60; // 60 frames for 1 second animation
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                element.textContent = Math.floor(current) + suffix + '+';
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target + suffix + '+';
            }
        };
        
        updateCounter();
    }

    showNewsletterAfterDelay() {
        setTimeout(() => {
            const newsletterModal = document.getElementById('newsletterModal');
            if (newsletterModal && !localStorage.getItem('newsletter_shown')) {
                newsletterModal.style.display = 'block';
                localStorage.setItem('newsletter_shown', 'true');
                this.trackInteraction('newsletter_auto_show');
            }
        }, 30000); // Show after 30 seconds
    }

    async loadAnalytics() {
        try {
            const response = await fetch('/api/analytics');
            const data = await response.json();
            this.analytics = { ...this.analytics, ...data };
            this.updateAnalyticsDisplay();
        } catch (error) {
            console.error('Analytics loading error:', error);
        }
    }

    async trackSectionView(section) {
        try {
            const response = await fetch(`/api/track/${section}`);
            const data = await response.json();
            this.analytics.sectionViews[section] = data.views;
            this.updateAnalyticsDisplay();
        } catch (error) {
            console.error('Section tracking error:', error);
        }
    }

    async trackInteraction(type, data = {}) {
        try {
            const response = await fetch('/api/interact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ type, data })
            });
            const result = await response.json();
            this.analytics.interactions = result.interaction_count;
        } catch (error) {
            console.error('Interaction tracking error:', error);
        }
    }

    updateAnalyticsDisplay() {
        // Update page views in hero
        const pageViewsElement = document.getElementById('pageViews');
        if (pageViewsElement) {
            pageViewsElement.textContent = `${this.analytics.total_page_views || 0} page views today`;
        }

        // Update footer analytics
        const analyticsDisplay = document.getElementById('analyticsDisplay');
        if (analyticsDisplay) {
            const totalSectionViews = Object.values(this.analytics.sectionViews || {})
                .reduce((sum, views) => sum + views, 0);
            
            analyticsDisplay.innerHTML = `
                <p>Page Views: ${this.analytics.total_page_views || 0}</p>
                <p>Section Views: ${totalSectionViews}</p>
                <p>Interactions: ${this.analytics.interactions || 0}</p>
                ${this.analytics.most_viewed_section ? 
                    `<p>Popular: ${this.analytics.most_viewed_section}</p>` : ''}
            `;
        }
    }

    setupPerformanceMonitoring() {
        // Monitor page load performance
        window.addEventListener('load', () => {
            setTimeout(() => {
                if (performance.getEntriesByType) {
                    const perfData = performance.getEntriesByType('navigation')[0];
                    if (perfData) {
                        const loadTime = perfData.loadEventEnd - perfData.loadEventStart;
                        const domTime = perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart;
                        
                        this.trackInteraction('page_performance', {
                            load_time: loadTime,
                            dom_time: domTime,
                            user_agent: navigator.userAgent
                        });
                    }
                }
            }, 0);
        });

        // Monitor errors
        window.addEventListener('error', (e) => {
            this.trackInteraction('javascript_error', {
                message: e.message,
                filename: e.filename,
                lineno: e.lineno,
                colno: e.colno
            });
        });
    }
}

// Initialize the blog application
const blogApp = new BlogApp();

// Expose for debugging
window.blogApp = blogApp;

// Additional utility functions
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K for search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.getElementById('searchInput')?.focus();
        blogApp.trackInteraction('keyboard_shortcut', { shortcut: 'search' });
    }
    
    // Escape to close modals
    if (e.key === 'Escape') {
        document.getElementById('searchModal').style.display = 'none';
        document.getElementById('newsletterModal').style.display = 'none';
        document.querySelector('.performance-content')?.classList.remove('active');
    }
});

console.log('🚀 TechInsight Blog loaded successfully!');
console.log('📊 Analytics and performance monitoring active');
console.log('🔍 Search functionality ready');
console.log('📧 Newsletter integration enabled');