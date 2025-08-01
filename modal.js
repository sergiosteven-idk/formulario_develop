// modal.js
// Elementos del DOM
const form = document.getElementById('senaForm');
const alertPopup = document.getElementById('alertPopup');
const alertMessage = document.getElementById('alertMessage');
const alertTitle = document.getElementById('alertTitle');
const alertIcon = document.getElementById('alertIcon');
const alertClose = document.querySelector('.alert-close');
const alertOk = document.getElementById('alertOk');

// Función para mostrar la alerta de error
function showAlert(message) {
    alertTitle.textContent = 'Error en el formulario';
    alertIcon.textContent = '⚠️';
    alertMessage.textContent = message;
    alertPopup.style.display = 'flex';
    
    // Restaurar estilos de error
    const alertContent = document.querySelector('.alert-content');
    alertContent.style.borderLeft = '5px solid #ff4757';
    alertOk.style.background = '#ff4757';
}

// Función para mostrar la alerta de éxito
function showSuccessAlert(message) {
    alertTitle.textContent = '¡Éxito!';
    alertIcon.textContent = '✅';
    alertMessage.textContent = message;
    alertPopup.style.display = 'flex';
    
    // Cambiar estilos para éxito
    const alertContent = document.querySelector('.alert-content');
    alertContent.style.borderLeft = '5px solid #2ed573';
    alertOk.style.background = '#2ed573';
}

// Función para ocultar la alerta
function hideAlert() {
    alertPopup.style.display = 'none';
}

// Event listeners para cerrar la alerta
alertClose.addEventListener('click', hideAlert);
alertOk.addEventListener('click', hideAlert);
alertPopup.addEventListener('click', function(e) {
    if (e.target === alertPopup) {
        hideAlert();
    }
});

// Función de validación personalizada
function validateForm() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const age = document.getElementById('age').value;
    const option = document.getElementById('option').value;
    const buycar = document.querySelector('input[name="buycar"]:checked');
    const carbrand = document.getElementById('carbrand').value;
    const transportation = document.querySelectorAll('input[name="transportation"]:checked');

    // Validar nombre
    if (!name) {
        showAlert('Por favor, ingrese su nombre.');
        return false;
    }

    // Validar nombre (solo letras y espacios)
    if (!/^[a-zA-ZÀ-ÿ\s]+$/.test(name)) {
        showAlert('El nombre solo debe contener letras y espacios.');
        return false;
    }

    // Validar email
    if (!email) {
        showAlert('Por favor, ingrese su email.');
        return false;
    }

    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showAlert('Por favor, ingrese un email válido.');
        return false;
    }

    // Validar edad
    if (!age) {
        showAlert('Por favor, ingrese su edad.');
        return false;
    }

    // Validar rango de edad
    if (age < 1 || age > 120) {
        showAlert('La edad debe estar entre 1 y 120 años.');
        return false;
    }

    // Validar selección de opción
    if (!option) {
        showAlert('Por favor, seleccione una opción del primer menú desplegable.');
        return false;
    }

    // Validar radio button de compra de carro
    if (!buycar) {
        showAlert('Por favor, seleccione si planea comprar un carro en los próximos 5 años.');
        return false;
    }

    // Validar marca de carro favorita
    if (!carbrand) {
        showAlert('Por favor, seleccione su marca de carro favorita.');
        return false;
    }

    // Validar al menos un medio de transporte
    if (transportation.length === 0) {
        showAlert('Por favor, seleccione al menos un medio de transporte que posea.');
        return false;
    }

    return true;
}

// Event listener para el envío del formulario
form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    if (validateForm()) {
        // Si todas las validaciones pasan - mostrar éxito
        showSuccessAlert('¡Formulario enviado exitosamente! Gracias por proporcionar sus datos.');
        
        // Opcional: resetear el formulario después de un delay
        setTimeout(() => {
            form.reset();
            hideAlert();
        }, 3000);
    }
});

// Validación en tiempo real para algunos campos
document.getElementById('name').addEventListener('input', function() {
    const name = this.value;
    if (name && !/^[a-zA-ZÀ-ÿ\s]*$/.test(name)) {
        this.style.borderColor = '#ff4757';
    } else {
        this.style.borderColor = '';
    }
});

document.getElementById('email').addEventListener('blur', function() {
    const email = this.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email && !emailRegex.test(email)) {
        this.style.borderColor = '#ff4757';
    } else {
        this.style.borderColor = '';
    }
});

document.getElementById('age').addEventListener('input', function() {
    const age = this.value;
    if (age && (age < 1 || age > 120)) {
        this.style.borderColor = '#ff4757';
    } else {
        this.style.borderColor = '';
    }
});