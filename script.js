/**
 * MALUCA CAFETERÍA - JAVASCRIPT
 * Funcionalidad interactiva y animaciones
 * Organizado por características y funciones
 */

// ==========================================================================
// 1. INICIALIZACIÓN Y CONFIGURACIÓN
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    initSmoothScroll();
    initParallaxEffect();
    initScrollAnimations();
    initHoverEffects();
    initNavigationBackground();
    initButtonRipple();
    initLazyLoading();
    initMobileMenu();
});

// ==========================================================================
// 2. NAVEGACIÓN SUAVE (SMOOTH SCROLL)
// ==========================================================================

/**
 * Implementa scroll suave para todos los enlaces de anclaje
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                const headerOffset = 100;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Actualizar URL sin recargar la página
                history.pushState(null, null, targetId);
            }
        });
    });
}

// ==========================================================================
// 3. EFECTO PARALLAX
// ==========================================================================

/**
 * Crea efecto parallax en elementos con clase .parallax
 */
function initParallaxEffect() {
    const parallaxElements = document.querySelectorAll('.parallax');
    
    if (parallaxElements.length === 0) return;

    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                updateParallax();
                ticking = false;
            });
            ticking = true;
        }
    });

    function updateParallax() {
        const scrolled = window.pageYOffset;
        
        parallaxElements.forEach(element => {
            const speed = element.dataset.speed || 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translate3d(0, ${yPos}px, 0)`;
        });
    }
}

// ==========================================================================
// 4. ANIMACIONES AL HACER SCROLL (INTERSECTION OBSERVER)
// ==========================================================================

/**
 * Anima elementos cuando entran en el viewport
 */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-slide-up');
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Dejar de observar después de animar
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observar todas las secciones
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(section);
    });

    // Observar tarjetas y artículos individuales
    document.querySelectorAll('article, .hover-lift').forEach(element => {
        observer.observe(element);
    });
}

// ==========================================================================
// 5. EFECTOS DE HOVER MEJORADOS
// ==========================================================================

/**
 * Agrega efectos de hover suaves a las tarjetas
 */
function initHoverEffects() {
    document.querySelectorAll('.hover-lift').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
            this.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.1)';
        });
    });
}

// ==========================================================================
// 6. FONDO DINÁMICO DE NAVEGACIÓN
// ==========================================================================

/**
 * Cambia el fondo de la navegación al hacer scroll
 */
function initNavigationBackground() {
    const nav = document.querySelector('nav');
    let lastScrollY = window.pageYOffset;
    let ticking = false;

    window.addEventListener('scroll', () => {
        lastScrollY = window.pageYOffset;

        if (!ticking) {
            window.requestAnimationFrame(() => {
                updateNavigation(lastScrollY);
                ticking = false;
            });
            ticking = true;
        }
    });

    function updateNavigation(scrollY) {
        if (scrollY > 100) {
            nav.style.background = 'rgba(255, 255, 255, 0.95)';
            nav.style.backdropFilter = 'blur(20px)';
            nav.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            nav.style.background = 'rgba(255, 255, 255, 0.1)';
            nav.style.backdropFilter = 'blur(10px)';
            nav.style.boxShadow = 'none';
        }
    }
}

// ==========================================================================
// 7. EFECTO RIPPLE EN BOTONES
// ==========================================================================

/**
 * Crea efecto ripple al hacer clic en botones
 */
function initButtonRipple() {
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('click', function(e) {
            // Crear elemento ripple
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            
            // Calcular posición y tamaño
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            // Aplicar estilos
            ripple.style.width = ripple.style.height = `${size}px`;
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            
            // Agregar al botón
            this.appendChild(ripple);
            
            // Remover después de la animación
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// ==========================================================================
// 8. LAZY LOADING DE IMÁGENES (si se agregan)
// ==========================================================================

/**
 * Implementa lazy loading para imágenes
 */
function initLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img.lazy').forEach(img => {
            imageObserver.observe(img);
        });
    } else {
        // Fallback para navegadores que no soportan IntersectionObserver
        const lazyImages = document.querySelectorAll('img.lazy');
        lazyImages.forEach(img => {
            img.src = img.dataset.src;
            img.classList.remove('lazy');
        });
    }
}

// ==========================================================================
// 9. MANEJO DE FORMULARIOS (para el pre-registro)
// ==========================================================================

/**
 * Maneja el envío del formulario de pre-registro
 */
function initFormHandling() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Aquí se puede agregar la lógica de envío a backend
            const formData = new FormData(this);
            
            // Mostrar mensaje de éxito
            showNotification('¡Gracias por registrarte! Te notificaremos cuando abramos.', 'success');
            
            // Resetear formulario
            this.reset();
        });
    });
}

// ==========================================================================
// 10. SISTEMA DE NOTIFICACIONES
// ==========================================================================

/**
 * Muestra notificaciones toast
 * @param {string} message - Mensaje a mostrar
 * @param {string} type - Tipo de notificación (success, error, info)
 */
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-24 right-6 z-50 px-6 py-4 rounded-lg shadow-lg transform transition-all duration-300 ${
        type === 'success' ? 'bg-green-500' : 
        type === 'error' ? 'bg-red-500' : 
        'bg-blue-500'
    } text-white`;
    notification.textContent = message;
    notification.style.opacity = '0';
    notification.style.transform = 'translateX(100%)';
    
    document.body.appendChild(notification);
    
    // Animar entrada
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ==========================================================================
// 11. MANEJO DE MENÚ MÓVIL
// ==========================================================================

/**
 * Maneja el menú móvil responsive con hamburguesa
 */
function initMobileMenu() {
    const menuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    console.log('Inicializando menú móvil...', { menuButton, mobileMenu });
    
    if (!menuButton || !mobileMenu) {
        console.error('No se encontraron elementos del menú móvil');
        return;
    }
    
    console.log('Menú móvil inicializado correctamente');
    
    // Toggle menu al hacer clic en hamburguesa
    menuButton.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        const isOpen = mobileMenu.classList.contains('active');
        
        console.log('Click en menú hamburguesa, isOpen:', isOpen);
        
        if (isOpen) {
            // Cerrar menú
            mobileMenu.classList.remove('active');
            menuButton.classList.remove('active');
            menuButton.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        } else {
            // Abrir menú
            mobileMenu.classList.add('active');
            menuButton.classList.add('active');
            menuButton.setAttribute('aria-expanded', 'true');
            document.body.style.overflow = 'hidden';
        }
    });
    
    // Cerrar menú al hacer clic en un enlace
    const menuLinks = mobileMenu.querySelectorAll('.mobile-menu-link');
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            menuButton.classList.remove('active');
            menuButton.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });
    
    // Cerrar menú al hacer clic en el overlay
    mobileMenu.addEventListener('click', (e) => {
        if (e.target === mobileMenu) {
            mobileMenu.classList.remove('active');
            menuButton.classList.remove('active');
            menuButton.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }
    });
    
    // Cerrar menú con tecla Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            menuButton.classList.remove('active');
            menuButton.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }
    });
}

// ==========================================================================
// 12. CONTADOR REGRESIVO (para apertura)
// ==========================================================================

/**
 * Crea un contador regresivo hasta la fecha de apertura
 * @param {Date} targetDate - Fecha objetivo
 */
function initCountdown(targetDate) {
    const countdownElement = document.getElementById('countdown');
    if (!countdownElement) return;
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = targetDate - now;
        
        if (distance < 0) {
            countdownElement.innerHTML = '¡Ya estamos abiertos!';
            return;
        }
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        countdownElement.innerHTML = `
            <div class="flex gap-4 justify-center">
                <div class="text-center">
                    <div class="text-4xl font-bold text-gold">${days}</div>
                    <div class="text-sm text-gray-600">Días</div>
                </div>
                <div class="text-center">
                    <div class="text-4xl font-bold text-gold">${hours}</div>
                    <div class="text-sm text-gray-600">Horas</div>
                </div>
                <div class="text-center">
                    <div class="text-4xl font-bold text-gold">${minutes}</div>
                    <div class="text-sm text-gray-600">Min</div>
                </div>
                <div class="text-center">
                    <div class="text-4xl font-bold text-gold">${seconds}</div>
                    <div class="text-sm text-gray-600">Seg</div>
                </div>
            </div>
        `;
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// ==========================================================================
// 13. DETECCIÓN DE PREFERENCIAS DEL USUARIO
// ==========================================================================

/**
 * Detecta y respeta las preferencias del usuario
 */
function detectUserPreferences() {
    // Detección de preferencia de movimiento reducido
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.documentElement.style.setProperty('--animation-duration', '0.01ms');
    }
    
    // Detección de esquema de color preferido (dark mode)
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        // Se puede implementar modo oscuro aquí si se desea
        console.log('Usuario prefiere modo oscuro');
    }
}

// Ejecutar al cargar
detectUserPreferences();

// ==========================================================================
// 14. PERFORMANCE MONITORING
// ==========================================================================

/**
 * Monitorea el rendimiento de la página
 */
function monitorPerformance() {
    if ('PerformanceObserver' in window) {
        // Observar métricas de rendimiento
        const perfObserver = new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
                console.log(`${entry.name}: ${entry.startTime}ms`);
            }
        });
        
        perfObserver.observe({ entryTypes: ['navigation', 'paint'] });
    }
}

// Ejecutar solo en desarrollo
if (window.location.hostname === 'localhost') {
    monitorPerformance();
}

// ==========================================================================
// 15. UTILIDADES GENERALES
// ==========================================================================

/**
 * Debounce function para optimizar eventos
 * @param {Function} func - Función a ejecutar
 * @param {number} wait - Tiempo de espera en ms
 */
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

/**
 * Throttle function para limitar ejecución
 * @param {Function} func - Función a ejecutar
 * @param {number} limit - Límite de tiempo en ms
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ==========================================================================
// 16. ACCESIBILIDAD MEJORADA
// ==========================================================================

/**
 * Mejora la accesibilidad del sitio
 */
function enhanceAccessibility() {
    // Agregar skip link para navegación por teclado
    const skipLink = document.createElement('a');
    skipLink.href = '#inicio';
    skipLink.textContent = 'Saltar al contenido principal';
    skipLink.className = 'sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-gold focus:text-white focus:px-4 focus:py-2 focus:rounded';
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Mejorar anuncios para lectores de pantalla
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
        section.setAttribute('role', 'region');
        const heading = section.querySelector('h2');
        if (heading) {
            section.setAttribute('aria-labelledby', heading.id || `heading-${section.id}`);
        }
    });
}

// Ejecutar mejoras de accesibilidad
enhanceAccessibility();

// ==========================================================================
// 17. EASTER EGGS Y DETALLES DIVERTIDOS
// ==========================================================================

/**
 * Agrega pequeños detalles divertidos
 */
function addEasterEggs() {
    // Mensaje en consola
    console.log('%c¡Bienvenido a Maluca! ☕', 'font-size: 20px; color: #D4AF37; font-weight: bold;');
    console.log('%cSi estás viendo esto, ¡nos encantaría que trabajes con nosotros!', 'font-size: 14px; color: #8B4513;');
    console.log('%cContáctanos en: hola@malucacafe.com', 'font-size: 12px; color: #666;');
}

addEasterEggs();

// ==========================================================================
// FIN DEL SCRIPT
// ==========================================================================

// Exportar funciones para uso externo si es necesario
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initSmoothScroll,
        initParallaxEffect,
        initScrollAnimations,
        showNotification,
        debounce,
        throttle
    };
}
