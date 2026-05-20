// Selección de elementos
const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const togglePassword = document.getElementById('togglePassword');

// 1. Lógica para visualizar la contraseña (El Ojo)
if (togglePassword) {
    togglePassword.addEventListener('click', function () {
        // Cambiamos el tipo de input
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        // Cambiamos el icono según el estado
        this.textContent = type === 'password' ? '👁️' : '🙈';
    });
}

// 2. Limpieza de errores al escribir (Feedback visual inmediato)
emailInput.addEventListener('input', () => {
    emailError.textContent = "";
    emailInput.style.borderColor = "#c8e6c9"; // Color verde original
});

passwordInput.addEventListener('input', () => {
    passwordError.textContent = "";
    passwordInput.style.borderColor = "#c8e6c9";
});

// 3. Validación del Formulario
loginForm.addEventListener('submit', function(event) {
    event.preventDefault(); 

    const email = emailInput.value.trim();
    const password = passwordInput.value;
    let isValid = true;

    // Validación de Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
        emailError.textContent = "El correo es obligatorio.";
        emailInput.style.borderColor = "#d32f2f"; // Rojo de error
        isValid = false;
    } else if (!emailRegex.test(email)) {
        emailError.textContent = "Ingresa un formato de correo válido.";
        emailInput.style.borderColor = "#d32f2f";
        isValid = false;
    }

    // Validación de Contraseña
    if (password.length < 6) {
        passwordError.textContent = "La contraseña debe tener al menos 6 caracteres.";
        passwordInput.style.borderColor = "#d32f2f";
        isValid = false;
    }

    // Redirección si todo está correcto
    if (isValid) {
        // Redirigimos a la ruta que especificaste
        window.location.href = "../../HTML/Informacion/a.html";
    }
});

// 4. Manejo del inicio de sesión REAL con Google
window.handleGoogleSignIn = function(response) {
    // Decodificamos el Token de seguridad (JWT) que nos envía Google
    const responsePayload = decodeJwtResponse(response.credential);

    // Creamos el usuario extrayendo sus datos de su cuenta de Gmail real
    const googleUser = {
        name: responsePayload.name,
        email: responsePayload.email,
        username: responsePayload.email.split('@')[0], // Usamos lo que va antes del @ como usuario
        points: 200 // Te regalamos 200 puntos por iniciar con Google
    };

    // Guardamos en la memoria y redirigimos a la página
    localStorage.setItem("currentUser", JSON.stringify(googleUser));
    window.location.href = "../../HTML/Informacion/a.html";
};

// Función especial para desencriptar el Token de Google
function decodeJwtResponse(token) {
    let base64Url = token.split('.')[1];
    let base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    let jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    return JSON.parse(jsonPayload);
}