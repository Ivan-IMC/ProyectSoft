// Inicializar animaciones AOS
AOS.init({ duration: 1000, once: true });

// Cambio de estilo del Navbar al hacer scroll
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.glass-nav');
    if (window.scrollY > 100) {
        nav.style.padding = '12px 8%';
        nav.style.background = 'rgba(255, 255, 255, 0.98)';
        nav.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
    } else {
        nav.style.padding = '20px 8%';
        nav.style.background = 'rgba(255, 255, 255, 0.85)';
        nav.style.boxShadow = 'none';
    }
});

// Mensaje interactivo para el botón de cotización
const quoteBtn = document.querySelector('.btn-quote');
if (quoteBtn) {
    quoteBtn.addEventListener('click', () => {
        const email = prompt("Ingrese su correo institucional para recibir el catálogo PDF:");
        if(email) {
            alert("¡Solicitud enviada! Recibirá la información en menos de 2 horas.");
        }
    });
}

// Suavizado de anclas (Smooth Scroll)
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

// Efecto Parallax suave para el Hero
window.addEventListener('scroll', () => {
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        let offset = window.pageYOffset;
        heroContent.style.transform = `translateY(${offset * 0.3}px)`;
        heroContent.style.opacity = 1 - (offset / 800);
    }
});