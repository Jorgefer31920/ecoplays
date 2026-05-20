let prefix = '../';
const scripts = document.getElementsByTagName('script');
for (let script of scripts) {
    const src = script.getAttribute('src');
    if (src && src.includes('header.js')) {
        const match = src.match(/(\.\.\/)+/);
        if (match) {
            const count = match[0].match(/\.\.\//g).length;
            prefix = '../'.repeat(Math.max(1, count - 1));
        }
    }
}

// Inyectar el CSS del Header inmediatamente (fuera del DOMContentLoaded) para evitar FOUC
const cssLink = document.createElement("link");
cssLink.rel = "stylesheet";
cssLink.href = `../${prefix}Css/Header/header.css`; // Eliminamos el truco anti-caché para permitir que el navegador lo guarde
document.head.appendChild(cssLink);

document.addEventListener("DOMContentLoaded", () => {
    console.log("✅ header.js cargado correctamente (Versión letras grandes)");
    
    const headerHTML = `
        <header id="main-header" class="global-header">
            <div class="header-logo-container">
                <a href="${prefix}Perfil/perfil.html" class="profile-circle" title="Mi Perfil">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                </a>
                <h1 class="header-title">EcoPlay</h1>
                <div class="hamburger-menu" id="hamburger-btn">
                    <span class="bar"></span>
                    <span class="bar"></span>
                    <span class="bar"></span>
                </div>
            </div>
            <div class="header-nav-container">
                <nav class="header-nav">
                    <ul class="header-nav-list">
                        <li class="header-nav-item"><a class="header-nav-link" href="${prefix}Informacion/a.html">Información</a></li>
                        <li class="header-nav-item"><a class="header-nav-link" href="${prefix}Datos/d.html">Datos</a></li>
                        <li class="header-nav-item"><a class="header-nav-link" href="${prefix}Quiz/quiz.html">Quiz</a></li>
                        <li class="header-nav-item"><a class="header-nav-link" href="${prefix}Juegos/juegos.html">Juegos</a></li>
                        <li class="header-nav-item"><a class="header-nav-link" href="${prefix}RetosSemanales/RetosSemanales.html">Retos semanales</a></li>
                        <li class="header-nav-item"><a class="header-nav-link" href="${prefix}Clasificaciones/clasificaciones.html">Clasificaciones</a></li>
                    </ul>
                </nav>
            </div>
        </header>
    `;
    document.body.insertAdjacentHTML("afterbegin", headerHTML);

    // Lógica del menú hamburguesa
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navList = document.querySelector('.header-nav-list');
    hamburgerBtn.addEventListener('click', () => {
        navList.classList.toggle('active');
        hamburgerBtn.classList.toggle('active');
    });
});
