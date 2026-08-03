/**
 * Chaveiro Codificado - Landing Page
 * Script de funcionalidades interativas
 */

// ============================================
// INICIALIZAÇÃO
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initializeInteractions();
    optimizePerformance();
});

// ============================================
// INTERAÇÕES GERAIS
// ============================================

function initializeInteractions() {
    // Adiciona efeito de scroll suave aos links
    addSmoothScrolling();
    
    // Anima elementos ao entrar na viewport
    observeElements();
    
    // Gerencia o header sticky
    manageHeaderSticky();
    
    // Rastreia cliques em CTAs
    trackCTAClicks();
}

// ============================================
// SCROLL SUAVE
// ============================================

function addSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
}

// ============================================
// OBSERVADOR DE ELEMENTOS (ANIMAÇÕES)
// ============================================

function observeElements() {
    // Verifica suporte a Intersection Observer
    if (!('IntersectionObserver' in window)) {
        console.log('Intersection Observer não suportado');
        return;
    }

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Desativa observação após animar
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observa cards de serviço
    document.querySelectorAll('.service-card').forEach(card => {
        observer.observe(card);
    });

    // Observa itens de diferenciais
    document.querySelectorAll('.differential-item').forEach(item => {
        observer.observe(item);
    });
}

// ============================================
// HEADER STICKY
// ============================================

function manageHeaderSticky() {
    const header = document.querySelector('.header');
    let lastScrollTop = 0;

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        // Adiciona sombra ao header quando há scroll
        if (scrollTop > 10) {
            header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.3)';
        } else {
            header.style.boxShadow = 'none';
        }

        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    }, false);
}

// ============================================
// RASTREAMENTO DE CLIQUES EM CTAS
// ============================================

function trackCTAClicks() {
    const ctaButtons = document.querySelectorAll(
        '.btn-primary, .btn-header, .whatsapp-float'
    );

    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Log simples de clique (pode ser expandido com analytics)
            const buttonText = this.textContent.trim();
            console.log(`CTA clicado: ${buttonText}`);
            
            // Rastreia com Google Analytics (se disponível)
            if (typeof gtag !== 'undefined') {
                gtag('event', 'cta_click', {
                    'button_text': buttonText,
                    'timestamp': new Date().toISOString()
                });
            }
        });
    });
}

// ============================================
// OTIMIZAÇÕES DE PERFORMANCE
// ============================================

function optimizePerformance() {
    // Lazy loading de imagens (se houver)
    lazyLoadImages();
    
    // Prefetch de recursos críticos
    prefetchResources();
    
    // Desabilita animations para usuários que preferem
    respectReducedMotion();
}

// ============================================
// LAZY LOADING DE IMAGENS
// ============================================

function lazyLoadImages() {
    if (!('IntersectionObserver' in window)) {
        return;
    }

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                
                // Carrega imagem
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                
                // Desativa observação
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// PREFETCH DE RECURSOS
// ============================================

function prefetchResources() {
    // Prefetch do WhatsApp (domínio externo)
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = 'https://wa.me';
    document.head.appendChild(link);
}

// ============================================
// RESPEITA PREFERÊNCIA DE MOTION
// ============================================

function respectReducedMotion() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
        document.documentElement.style.scrollBehavior = 'auto';
        console.log('Modo de motion reduzido ativado');
    }
}

// ============================================
// FUNÇÕES AUXILIARES
// ============================================

/**
 * Detecta se o dispositivo é mobile
 */
function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
    );
}

/**
 * Detecta conexão lenta
 */
function isSlowConnection() {
    if ('connection' in navigator) {
        const connection = navigator.connection;
        return connection.effectiveType === '4g' || connection.effectiveType === '3g';
    }
    return false;
}

/**
 * Log de debug (apenas em desenvolvimento)
 */
function debugLog(message, data = null) {
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        console.log(`[DEBUG] ${message}`, data || '');
    }
}

// ============================================
// EVENT LISTENERS GLOBAIS
// ============================================

// Monitora mudanças de orientação
window.addEventListener('orientationchange', function() {
    debugLog('Orientação mudou para:', window.orientation);
});

// Monitora mudanças de visibilidade
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        debugLog('Página ficou oculta');
    } else {
        debugLog('Página ficou visível');
    }
});

// ============================================
// INICIALIZAÇÃO FINAL
// ============================================

debugLog('Landing Page Chaveiro Codificado carregada com sucesso');
