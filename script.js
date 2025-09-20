// Configuración de la animación del texto
const spans = document.querySelectorAll('.line span');
spans.forEach((span, index) => {
  span.style.animationDelay = `${index * 0.1}s`;
});

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    // Configurar event listeners para los botones
    document.getElementById('addBalloonBtn').addEventListener('click', addBalloon);
    document.getElementById('changeBgBtn').addEventListener('click', changeBackground);
    
    // Añadir algunas estrellas adicionales
    addStars();
    
    // Añadir algunos globos adicionales al cargar
    for (let i = 0; i < 3; i++) {
        setTimeout(addBalloon, i * 1000);
    }
    
    // Manejar imagen si no se carga correctamente
    const birthdayImage = document.querySelector('.card-image img');
    if (birthdayImage) {
        birthdayImage.onerror = function() {
            this.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="250" height="250" viewBox="0 0 250 250"><rect width="250" height="250" fill="%23f0f0f0" rx="20"/><text x="125" y="125" font-family="Arial" font-size="20" text-anchor="middle" fill="%23333">Imagen de cumpleaños</text></svg>';
            this.alt = "Imagen de cumpleaños no disponible";
        };
    }
});

// Función para añadir un nuevo globo
function addBalloon() {
    const balloons = document.querySelector('.balloons');
    const colors = ['red', 'blue', 'yellow', 'green', 'purple', 'orange'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    const balloon = document.createElement('div');
    balloon.className = `balloon ${randomColor}`;
    balloon.style.left = `${Math.random() * 90 + 5}%`;
    balloon.style.animationDelay = `${Math.random() * 5}s`;
    
    balloons.appendChild(balloon);
    
    // Eliminar el globo después de que termine la animación
    setTimeout(() => {
        if (balloon.parentNode) {
            balloon.remove();
        }
    }, 15000);
}

// Función para cambiar el fondo
function changeBackground() {
    const gradients = [
        'to bottom, #0a192f, #142850',
        'to bottom, #1a1a2e, #16213e',
        'to bottom, #000428, #004e92',
        'to bottom, #3a1c71, #d76d77, #ffaf7b',
        'to bottom, #2b5876, #4e4376'
    ];
    
    const randomGradient = gradients[Math.floor(Math.random() * gradients.length)];
    document.body.style.background = `linear-gradient(${randomGradient})`;
}

// Función para añadir estrellas al fondo
function addStars() {
    const balloonsContainer = document.querySelector('.balloons');
    const starCount = 50;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        
        // Tamaño aleatorio
        const size = Math.random() * 3 + 1;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        
        // Posición aleatoria
        star.style.top = `${Math.random() * 100}%`;
        star.style.left = `${Math.random() * 100}%`;
        
        // Retraso de animación aleatorio
        star.style.animationDelay = `${Math.random() * 5}s`;
        
        balloonsContainer.appendChild(star);
    }
}

// Efecto de confeti al hacer clic en los botones
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', function() {
        createConfetti(this);
    });
});

function createConfetti(element) {
    const rect = element.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    
    for (let i = 0; i < 20; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
        confetti.style.borderRadius = '50%';
        confetti.style.left = `${x}px`;
        confetti.style.top = `${y}px`;
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9999';
        
        document.body.appendChild(confetti);
        
        const angle = Math.random() * Math.PI * 2;
        const velocity = 2 + Math.random() * 2;
        const xVelocity = Math.cos(angle) * velocity;
        const yVelocity = Math.sin(angle) * velocity;
        
        let posX = x;
        let posY = y;
        let opacity = 1;
        
        const animateConfetti = () => {
            posX += xVelocity;
            posY += yVelocity;
            yVelocity += 0.1; // Gravedad
            opacity -= 0.02;
            
            confetti.style.left = `${posX}px`;
            confetti.style.top = `${posY}px`;
            confetti.style.opacity = opacity;
            
            if (opacity > 0) {
                requestAnimationFrame(animateConfetti);
            } else {
                confetti.remove();
            }
        };
        
        requestAnimationFrame(animateConfetti);
    }
}