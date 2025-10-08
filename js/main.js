/**
 * ARCHIVO PRINCIPAL DE JAVASCRIPT
 * Maneja la navegación, interacciones y funcionalidades generales
 */

// ===== VARIABLES GLOBALES =====
let isMenuOpen = false;

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeScrollEffects();
    initializeFighters();
    initializeAnimations();
});

// ===== NAVEGACIÓN =====
function initializeNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    // Toggle del menú hamburguesa
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            isMenuOpen = !isMenuOpen;
        });
        
        // Cerrar menú al hacer click en un enlace
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                isMenuOpen = false;
            });
        });
    }
    
    // Efecto de scroll en la navbar
    window.addEventListener('scroll', function() {
        const navbar = document.getElementById('navbar');
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(15, 15, 35, 0.98)';
                navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
            } else {
                navbar.style.background = 'rgba(15, 15, 35, 0.95)';
                navbar.style.boxShadow = 'none';
            }
        }
    });
}

// ===== EFECTOS DE SCROLL =====
function initializeScrollEffects() {
    // Smooth scroll para botones CTA
    const ctaButtons = document.querySelectorAll('.cta-button');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Efecto de click
            button.style.transform = 'scale(0.95)';
            setTimeout(() => {
                button.style.transform = 'scale(1)';
            }, 150);
        });
    });
}

// ===== FUNCIÓN PARA SCROLL SUAVE =====
function scrollToGuide() {
    const guideSection = document.getElementById('guide-start');
    if (guideSection) {
        guideSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// ===== FILTROS DE PELEADORES =====
function initializeFighters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const fighterCards = document.querySelectorAll('.fighter-card');
    
    if (filterButtons.length > 0 && fighterCards.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remover clase active de todos los botones
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Agregar clase active al botón clickeado
                this.classList.add('active');
                
                const category = this.getAttribute('data-category');
                
                // Filtrar cards con animación
                fighterCards.forEach(card => {
                    const cardCategory = card.getAttribute('data-category');
                    
                    if (category === 'all' || cardCategory === category) {
                        card.style.display = 'block';
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 100);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(-20px)';
                        
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }
}

// ===== ANIMACIONES DE ENTRADA =====
function initializeAnimations() {
    // Intersection Observer para animaciones al hacer scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);
    
    // Observar elementos para animar
    const elementsToAnimate = document.querySelectorAll(
        '.feature-card, .fighter-card, .style-card, .tip-card, .glossary-item'
    );
    
    elementsToAnimate.forEach(element => {
        observer.observe(element);
    });
}

// ===== UTILIDADES =====
function showNotification(message, type = 'info') {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Estilos inline para la notificación
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#D72638'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
    `;
    
    document.body.appendChild(notification);
    
    // Mostrar notificación
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Ocultar y remover notificación
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// ===== MANEJO DE ERRORES =====
window.addEventListener('error', function(e) {
    console.error('Error en la aplicación:', e.error);
});

// ===== FUNCIONES EXPORTADAS GLOBALMENTE =====
window.scrollToGuide = scrollToGuide;
window.showNotification = showNotification;

// ===== DATOS DE EJEMPLO PARA DESARROLLO =====
const sampleFighters = [
    {
        name: "Jon Jones",
        weightClass: "heavyweight",
        record: "27-1-0",
        bio: "Considerado uno de los mejores peleadores de todos los tiempos.",
        stats: {
            koWins: 10,
            subWins: 6,
            titleDefenses: 11
        }
    },
    {
        name: "Israel Adesanya",
        weightClass: "middleweight",
        record: "24-3-0",
        bio: "Striker excepcional con background en kickboxing.",
        stats: {
            koWins: 15,
            subWins: 0,
            titleDefenses: 5
        }
    }
];

// Función para cargar datos dinámicamente (para futuro uso con backend)
function loadFighterData() {
    return new Promise((resolve) => {
        // Simular carga de datos
        setTimeout(() => {
            resolve(sampleFighters);
        }, 1000);
    });
}

console.log('UFC Guide - JavaScript cargado correctamente');
