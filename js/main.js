document.addEventListener('DOMContentLoaded', () => {
    
    // 1. LÓGICA DE LAS TABS (Pastor, 2 Carnes, 3 Carnes, Especiales)
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    if (tabBtns.length > 0) {
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                tabBtns.forEach(b => b.classList.remove('active'));
                tabContents.forEach(c => c.classList.remove('active'));
                btn.classList.add('active');
                const tabId = btn.getAttribute('data-tab');
                const content = document.getElementById(tabId);
                if (content) content.classList.add('active');
            });
        });
    }

    // 2. EFECTO DE SCROLL PARA LA NAVBAR
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.style.background = '#0d0d1a'; // El azul profundo que elegimos
                navbar.style.padding = '0.7rem 5%';
            } else {
                navbar.style.background = '#0d0d1a'; 
                navbar.style.padding = '1rem 5%';
            }
        }
    });

    // 3. VISOR DE IMÁGENES MAESTRO (LIGHTBOX CON FLECHAS)
    const modal = document.getElementById('modal-visor-imagen');
    const imgAmpliada = document.getElementById('img-ampliada');
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');
    const btnCerrar = document.querySelector('.cerrar-modal');

    // Aquí juntamos TODAS las imágenes: las de promo y las de los collages
    const imagenes = Array.from(document.querySelectorAll('.promo-imagen, .taquizas-collage img'));
    let indiceActual = 0;

    if (modal && imagenes.length > 0) {
        
        // Función para cambiar imagen
        const actualizarImagen = (index) => {
            if (index < 0) index = imagenes.length - 1;
            if (index >= imagenes.length) index = 0;
            indiceActual = index;
            imgAmpliada.src = imagenes[indiceActual].src;
        };

        // Asignar el evento click a CADA imagen encontrada
        imagenes.forEach((img, index) => {
            img.style.cursor = "zoom-in"; // Aseguramos que salga la lupita
            img.addEventListener('click', () => {
                modal.style.display = "flex";
                modal.classList.add('activo');
                actualizarImagen(index);
                document.body.style.overflow = 'hidden'; // Bloquear scroll
            });
        });

        // Eventos de flechas
        if (btnNext) {
            btnNext.addEventListener('click', (e) => {
                e.stopPropagation();
                actualizarImagen(indiceActual + 1);
            });
        }

        if (btnPrev) {
            btnPrev.addEventListener('click', (e) => {
                e.stopPropagation();
                actualizarImagen(indiceActual - 1);
            });
        }

        // Cerrar visor
        const cerrarVisor = () => {
            modal.style.display = "none";
            modal.classList.remove('activo');
            document.body.style.overflow = 'auto';
        };

        if (btnCerrar) btnCerrar.addEventListener('click', cerrarVisor);

        // Cerrar al clickear el fondo oscuro
        modal.addEventListener('click', (e) => {
            if (e.target === modal) cerrarVisor();
        });

        // Navegación por teclado
        document.addEventListener('keydown', (e) => {
            if (modal.style.display === "flex") {
                if (e.key === "ArrowRight") actualizarImagen(indiceActual + 1);
                if (e.key === "ArrowLeft") actualizarImagen(indiceActual - 1);
                if (e.key === "Escape") cerrarVisor();
            }
        });
    }
});