document.addEventListener("DOMContentLoaded", () => {
    // 1. Referencias a los elementos del HTML
    const nameEl = document.getElementById("user-name");
    const emailEl = document.getElementById("user-email");
    const usernameEl = document.getElementById("user-username");
    const pointsEl = document.getElementById("user-points");
    const btnEdit = document.getElementById("btn-edit");
    const btnLogout = document.getElementById("btn-logout");

    // 2. Intentamos obtener los datos del usuario logueado (simulación con localStorage)
    // En un futuro, estos datos se guardarán aquí al pasar por tu Iniciar.js
    let currentUser = JSON.parse(localStorage.getItem("currentUser"));

    // Si no hay datos (por si entras directo a perfil.html para probar), cargamos unos de prueba
    if (!currentUser) {
        currentUser = {
            name: "Usuario EcoPlay",
            email: "jugador@ecoplay.com",
            username: "eco_warrior99",
            points: 350
        };
    }

    // 3. Rellenamos los campos en la pantalla con los datos reales o de prueba
    if (nameEl) nameEl.textContent = currentUser.name;
    if (emailEl) emailEl.textContent = currentUser.email;
    if (usernameEl) usernameEl.textContent = currentUser.username;
    if (pointsEl) pointsEl.textContent = currentUser.points + " Pts";

    // 4. Lógica para el botón de Editar
    let isEditing = false;
    if (btnEdit) {
        btnEdit.addEventListener("click", () => {
            if (!isEditing) {
                // Cambiar al modo edición
                isEditing = true;
                btnEdit.textContent = "Guardar Cambios";
                
                // Reemplazamos el texto por campos input
                nameEl.innerHTML = `<input type="text" id="edit-name" value="${currentUser.name}" class="edit-input">`;
                emailEl.innerHTML = `<input type="email" id="edit-email" value="${currentUser.email}" class="edit-input">`;
                usernameEl.innerHTML = `<input type="text" id="edit-username" value="${currentUser.username}" class="edit-input">`;
            } else {
                // Guardar la nueva información
                const newName = document.getElementById("edit-name").value.trim();
                const newEmail = document.getElementById("edit-email").value.trim();
                const newUsername = document.getElementById("edit-username").value.trim();

                if (!newName || !newEmail || !newUsername) {
                    alert("Por favor, llena todos los campos antes de guardar.");
                    return;
                }

                // Actualizar el objeto y guardar en LocalStorage
                currentUser.name = newName;
                currentUser.email = newEmail;
                currentUser.username = newUsername;
                localStorage.setItem("currentUser", JSON.stringify(currentUser));

                // Volver a mostrar como texto normal
                nameEl.textContent = currentUser.name;
                emailEl.textContent = currentUser.email;
                usernameEl.textContent = currentUser.username;

                // Salir del modo edición
                isEditing = false;
                btnEdit.textContent = "Editar Perfil";
            }
        });
    }

    // 5. Lógica para el botón de Cerrar Sesión
    if (btnLogout) {
        btnLogout.addEventListener("click", () => {
            const confirmar = confirm("¿Estás seguro de que deseas cerrar sesión?");
            if (confirmar) {
                localStorage.removeItem("currentUser"); // Borramos la sesión del navegador
                alert("Sesión cerrada correctamente.");
                window.location.href = "../Bienvenida/bienvenida.html"; // Redirige a la página de bienvenida
            }
        });
    }
});