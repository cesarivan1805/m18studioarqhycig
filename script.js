/* ============================================================
   script.js — M18 Studio
   Lógica de interfaz: scroll, animaciones, modal y formulario
   ============================================================ */

/* ──────────────────────────────────────────────
   1. NAVBAR — compresión al hacer scroll
   ────────────────────────────────────────────── */
function handleNavbarScroll() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    if (window.scrollY > 50) {
        navbar.classList.add('nav-scrolled');
    } else {
        navbar.classList.remove('nav-scrolled');
    }
}

window.addEventListener('scroll', handleNavbarScroll);


/* ──────────────────────────────────────────────
   2. REVEAL — animar elementos al entrar en pantalla
   ────────────────────────────────────────────── */
function revealOnScroll() {
    const elements = document.querySelectorAll('.reveal');
    const windowHeight = window.innerHeight;
    const OFFSET = 100; // píxeles antes del borde inferior

    elements.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < windowHeight - OFFSET) {
            el.classList.add('active');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load',   revealOnScroll);


/* ──────────────────────────────────────────────
   3. MODAL DE COTIZACIÓN
   ────────────────────────────────────────────── */

/**
 * Abre o cierra el modal de cotización.
 * Se expone de forma global para que los botones inline puedan llamarla.
 */
function toggleModal() {
    const modal = document.getElementById('quote-modal');
    if (!modal) return;

    const isOpen = modal.style.display === 'flex';
    modal.style.display = isOpen ? 'none' : 'flex';
    document.body.style.overflow = isOpen ? 'auto' : 'hidden';
}

// Cerrar modal al hacer clic fuera del panel
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('quote-modal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) toggleModal();
        });
    }
});

// Cerrar modal con la tecla Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const modal = document.getElementById('quote-modal');
        if (modal && modal.style.display === 'flex') toggleModal();
    }
});


/* ──────────────────────────────────────────────
   4. FORMULARIO DE CONTACTO
   Envía los datos a Firebase (ver firebase.js)
   ────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.innerText;

        // Recopilar datos del formulario
        const formData = {
            nombre:   document.getElementById('form-name')?.value    || '',
            email:    document.getElementById('form-email')?.value   || '',
            tipo:     document.getElementById('form-type')?.value    || '',
            mensaje:  document.getElementById('form-message')?.value || '',
            fecha:    new Date().toISOString(),
        };

        // Estado visual: enviando…
        btn.innerText = 'Enviando...';
        btn.disabled = true;

        try {
            // Intentar guardar en Firebase si el módulo está disponible
            if (typeof window.guardarCotizacion === 'function') {
                await window.guardarCotizacion(formData);
            } else {
                // Fallback: simular envío (útil en desarrollo sin Firebase)
                await new Promise(resolve => setTimeout(resolve, 1000));
            }

            // Estado visual: éxito
            btn.innerText = '✓ Recibido Correctamente';
            btn.classList.add('bg-green-800', 'text-white');
            btn.classList.remove('bg-gold-muted', 'text-wood-dark');

            setTimeout(() => {
                toggleModal();
                form.reset();
                btn.innerText = originalText;
                btn.disabled = false;
                btn.classList.remove('bg-green-800', 'text-white');
                btn.classList.add('bg-gold-muted', 'text-wood-dark');
            }, 1500);

        } catch (error) {
            console.error('Error al enviar el formulario:', error);
            btn.innerText = '✗ Error. Intente de nuevo.';
            btn.classList.add('bg-red-900', 'text-white');

            setTimeout(() => {
                btn.innerText = originalText;
                btn.disabled = false;
                btn.classList.remove('bg-red-900', 'text-white');
            }, 2500);
        }
    });
});
