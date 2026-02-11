// ==================== MOBILE MENU ====================
document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');

            // Animar icono hamburguesa
            const icon = mobileBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Cerrar menú al hacer click en un enlace
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks) {
                navLinks.classList.remove('active');
                if (mobileBtn) {
                    const icon = mobileBtn.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
    });

    // 2. Load Articles
    loadArticles();

    // 3. Scroll Animations
    initScrollAnimations();

    // 4. Smooth Scroll for Anchors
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
});

// ==================== ARTICLES LOADING ====================
async function loadArticles() {
    const grid = document.getElementById('articles-grid');
    if (!grid) return;

    // Mostrar spinner mientras carga
    grid.innerHTML = '<div class="loading-spinner"><div class="spinner"></div></div>';

    try {
        // Intentar cargar artículos del JSON
        const response = await fetch('articles/index.json');

        if (response.ok) {
            const articles = await response.json();

            if (articles.length === 0) {
                showEmptyState(grid);
                return;
            }

            // Ordenar por fecha (más reciente primero)
            articles.sort((a, b) => new Date(b.date) - new Date(a.date));

            // Renderizar artículos
            grid.innerHTML = articles.map(article => `
                <article class="article-card" onclick="window.location.href='${article.url}'">
                    <div class="article-image-container" style="height: 200px; overflow: hidden;">
                        <img src="${getArticleImage(article)}" 
                             alt="${article.title}" 
                             class="article-image"
                             style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease;">
                    </div>
                    <div class="article-content">
                        <div class="article-meta">
                            <span>📅 ${formatDate(article.date)}</span>
                            <span>⏱️ ${article.readTime || '5 min'}</span>
                        </div>
                        <h3>${article.title}</h3>
                        <p class="article-excerpt">${article.excerpt || ''}</p>
                        <span class="read-more">Leer Análisis <i class="fas fa-arrow-right"></i></span>
                    </div>
                </article>
            `).join('');

        } else {
            showEmptyState(grid);
        }
    } catch (error) {
        console.error('Error cargando artículos:', error);
        showEmptyState(grid);
    }
}

function getArticleImage(article) {
    if (article.image && article.image.startsWith('http')) return article.image;
    if (article.image) return article.image; // Local path
    return `https://source.unsplash.com/800x600/?law,business,${article.id}`;
}

function showEmptyState(grid) {
    grid.innerHTML = `
        <div class="no-articles text-center" style="grid-column: 1 / -1; padding: 40px;">
            <i class="fas fa-newspaper" style="font-size: 48px; color: #cbd5e1; margin-bottom: 20px;"></i>
            <h3 style="color: #64748b;">Próximamente</h3>
            <p style="color: #94a3b8;">Análisis legal especializado en camino.</p>
        </div>
    `;
}

// ==================== UTILITIES ====================
function formatDate(dateString) {
    if (!dateString) return '';
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    try {
        return new Date(dateString).toLocaleDateString('es-BO', options);
    } catch (e) {
        return dateString;
    }
}

// ==================== SCROLL ANIMATIONS ====================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Animación inicial para elementos
    const elements = document.querySelectorAll('.service-card, .about-image, .about-content, .contact-info, .contact-form-wrapper');
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s ease-out';
        observer.observe(el);
    });
}
