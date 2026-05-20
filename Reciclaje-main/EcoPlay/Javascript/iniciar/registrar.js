const registerForm = document.getElementById('registerForm');

// 1. Lógica para ver contraseñas (Toggle)
function setupToggle(buttonId, inputId) {
    const btn = document.getElementById(buttonId);
    const input = document.getElementById(inputId);
    if (btn && input) {
        btn.addEventListener('click', () => {
            const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
            input.setAttribute('type', type);
            btn.textContent = type === 'password' ? '👁️' : '🙈';
        });
    }
}

setupToggle('togglePassword', 'password');
setupToggle('toggleConfirm', 'confirmPassword');

// 2. Función para limpiar errores visuales al escribir
function limpiarAlEscribir(inputId, errorId) {
    const input = document.getElementById(inputId);
    const errorSpan = document.getElementById(errorId);
    input.addEventListener('input', () => {
        errorSpan.textContent = "";
        input.style.borderColor = "#c8e6c9"; // Vuelve al verde original
    });
}

limpiarAlEscribir('username', 'nameError');
limpiarAlEscribir('email', 'emailError');
limpiarAlEscribir('password', 'passwordError');
limpiarAlEscribir('confirmPassword', 'confirmError');

// 3. Validación General del Formulario
registerForm.addEventListener('submit', function(event) {
    event.preventDefault();

    // Obtener elementos y valores
    const userField = document.getElementById('username');
    const emailField = document.getElementById('email');
    const passField = document.getElementById('password');
    const confirmField = document.getElementById('confirmPassword');

    const username = userField.value.trim();
    const email = emailField.value.trim();
    const pass = passField.value;
    const confirmPass = confirmField.value;

    let isValid = true;

    // --- Validar ID de Usuario (neri123, alfaromeo) ---
    const userRegex = /^[a-zA-Z0-9]+$/; // Solo letras y números, sin espacios
    if (username === "") {
        document.getElementById('nameError').textContent = "El ID es necesario.";
        userField.style.borderColor = "#d32f2f";
        isValid = false;
    } else if (username.length < 4) {
        document.getElementById('nameError').textContent = "El ID debe tener al menos 4 caracteres.";
        userField.style.borderColor = "#d32f2f";
        isValid = false;
    } else if (!userRegex.test(username)) {
        document.getElementById('nameError').textContent = "Usa solo letras y números (sin espacios).";
        userField.style.borderColor = "#d32f2f";
        isValid = false;
    }

    // --- Validar Email ---
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        document.getElementById('emailError').textContent = "Correo inválido.";
        emailField.style.borderColor = "#d32f2f";
        isValid = false;
    }

    // --- Validar Contraseña ---
    if (pass.length < 6) {
        document.getElementById('passwordError').textContent = "Debe tener al menos 6 caracteres.";
        passField.style.borderColor = "#d32f2f";
        isValid = false;
    }

    // --- Validar Coincidencia ---
    if (pass !== confirmPass) {
        document.getElementById('confirmError').textContent = "Las contraseñas no coinciden.";
        confirmField.style.borderColor = "#d32f2f";
        isValid = false;
    }

    // --- Éxito ---
    if (isValid) {
        // Guardamos el ID para usarlo en el futuro (opcional)
        localStorage.setItem('idUsuario', username);
        
        alert("¡Cuenta creada con éxito para: " + username + "!");
        window.location.href = "../Iniciar/iniciar.html";
    }
});