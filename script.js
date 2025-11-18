// JavaScript para La Fuente de Thor - Menú Digital con navegación responsive

document.addEventListener('DOMContentLoaded', function() {
    console.log('👑 La Fuente del Rey - Menú Digital Gourmet cargado correctamente');
    
    // Agregar efectos hover a los items del menú
    addHoverEffects();
    
    // Inicializar navegación con hamburguesa
    initMobileNavigation();
    
    // Smooth scroll para enlaces internos
    enableSmoothScrolling();
    
    // Efectos de animación al hacer scroll
    initScrollAnimations();
});

// Efectos hover para items del menú
function addHoverEffects() {
    const menuItems = document.querySelectorAll('.item');
    const prices = document.querySelectorAll('.price');
    
    // Efecto hover en items del menú
    menuItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });
    
    // Efecto especial en precios
    prices.forEach(price => {
        price.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
            this.style.transition = 'transform 0.3s ease';
            this.style.color = '#f1c40f';
        });
        
        price.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.color = '#f4d03f';
        });
    });
}

// Navegación móvil con menú hamburguesa
function initMobileNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (hamburger && navMenu) {
        // Toggle del menú hamburguesa
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Cerrar menú al hacer click en un enlace
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
        
        // Cerrar menú al hacer click fuera
        document.addEventListener('click', function(e) {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }
}

// Scroll suave para navegación interna
function enableSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                // Considerar la altura del header fijo
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Animaciones al hacer scroll
function initScrollAnimations() {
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
    
    // Observar secciones del menú
    const menuSections = document.querySelectorAll('.menu-section');
    menuSections.forEach(section => {
        observer.observe(section);
    });
}

// Función para detectar dispositivo móvil
function isMobile() {
    return window.innerWidth <= 768;
}

// Optimización para dispositivos móviles
if (isMobile()) {
    console.log('📱 Modo móvil detectado - Navegación hamburguesa activa para experiencia gourmet');
} else {
    console.log('🖥️ Modo desktop detectado - Navegación completa visible para La Fuente del Rey');
}

// Gestión de errores para imágenes
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        img.addEventListener('error', function() {
            this.style.display = 'none';
            console.warn(`❌ Error cargando imagen: ${this.src}`);
        });
        
        img.addEventListener('load', function() {
            console.log(`✅ Imagen cargada: ${this.alt}`);
        });
    });
});

// CSS dinámico para animaciones
const animationCSS = `
.animate-in {
    animation: fadeInUp 0.8s ease-out;
}

@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
`;

// Inyectar CSS de animaciones
const style = document.createElement('style');
style.textContent = animationCSS;
document.head.appendChild(style);

// Mensaje de bienvenida en consola
console.log(`
👑 LA FUENTE DEL REY - MENÚ DIGITAL GOURMET
═══════════════════════════════════════════════
✨ Experiencia gastronómica de alta cocina
📱 Navegación responsive con hamburguesa
💰 Precios en pesos chilenos (CLP)  
🇨🇱 Restaurante gourmet de elegancia real
🏆 Cocina de alta clase y presentaciones exquisitas
🚀 Listo para código QR!
`);