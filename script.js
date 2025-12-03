// --- FUNCIONALIDAD BÁSICA DEL MODELO 3D ---

document.addEventListener('DOMContentLoaded', () => {
    const modelViewer = document.querySelector('model-viewer');

    if (modelViewer) {
        // Ejemplo de cómo manejar un evento del modelo (opcional)
        modelViewer.addEventListener('load', () => {
            console.log('El modelo 3D ha cargado completamente. ¡Listo para interactuar!');
            // Podrías, por ejemplo, quitar un spinner de carga aquí.
        });

        // Ejemplo de cómo modificar propiedades del modelo con JS
        // Al hacer click en el botón, podrías detener la rotación automática
        const ctaButton = document.querySelector('.cta-button');
        ctaButton.addEventListener('click', (e) => {
            // e.preventDefault(); // Descomenta si el botón es solo para interactuar, no para navegar
            
            if (modelViewer.hasAttribute('auto-rotate')) {
                modelViewer.removeAttribute('auto-rotate');
                console.log('Rotación automática detenida para un examen más cercano.');
            }
            // Aquí iría la lógica de compra o navegación
        });

    } else {
        console.error('No se encontró la etiqueta <model-viewer>.');
    }
    
    // --- LÓGICA DE NAVEGACIÓN Y SCROLL ---
    
    // Ejemplo de smooth scroll (desplazamiento suave) a las anclas
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});