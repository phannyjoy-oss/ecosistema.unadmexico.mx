// ==================== BANNER DINÁMICO ====================
// Imágenes del banner (edita estas URLs antes de publicar)
const bannerImages = [
    'Banner1.png',
    'Banner2.png',
    'Banner3.png',
    'Banner4.png'
];
let currentBanner = 0;
let bannerInterval;

function initBanner() {
    const slidesContainer = document.getElementById('bannerSlides');
    const dotsContainer = document.getElementById('bannerDots');
    if (!slidesContainer || !dotsContainer) return;
    slidesContainer.innerHTML = '';
    dotsContainer.innerHTML = '';
    bannerImages.forEach((src, i) => {
        const slide = document.createElement('div');
        slide.className = 'banner-slide';
        slide.innerHTML = `<img src="${src}" alt="Banner ${i + 1}">`;
        slidesContainer.appendChild(slide);
        const dot = document.createElement('div');
        dot.className = 'banner-dot' + (i === 0 ? ' active' : '');
        dot.addEventListener('click', () => goToBanner(i));
        dotsContainer.appendChild(dot);
    });
    currentBanner = 0;
    updateBannerPosition();
    startBannerAuto();
}

function updateBannerPosition() {
    const slides = document.getElementById('bannerSlides');
    if (slides) slides.style.transform = `translateX(-${currentBanner * 100}%)`;
    document.querySelectorAll('.banner-dot').forEach((d, i) => d.classList.toggle('active', i === currentBanner));
}

function changeBanner(dir) {
    currentBanner = (currentBanner + dir + bannerImages.length) % bannerImages.length;
    updateBannerPosition();
    resetBannerAuto();
}

function goToBanner(index) {
    currentBanner = index;
    updateBannerPosition();
    resetBannerAuto();
}

function startBannerAuto() {
    clearInterval(bannerInterval);
    bannerInterval = setInterval(() => changeBanner(1), 5000);
}

function resetBannerAuto() {
    clearInterval(bannerInterval);
    startBannerAuto();
}

// ==================== NAVEGACIÓN ====================
let currentPage = 'bienvenida';
let isLoggedIn = false;

function showPage(pageName) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const pageEl = document.getElementById('page-' + pageName);
    if (pageEl) {
        pageEl.classList.add('active');
        currentPage = pageName;
        document.querySelectorAll('#navPreInner a, #navPostInner a, #navPreInner button, #navPostInner button').forEach(a => a.classList.remove('active'));
        const activeLink = document.querySelector(`[data-page="${pageName}"]`);
        if (activeLink) activeLink.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        initCarruselesOnPage(pageName);
        // Inicializar banner si estamos en inicioPost
        if (pageName === 'inicioPost') {
            setTimeout(initBanner, 100);
        }
    }
}

function doLogin() {
    isLoggedIn = true;
    document.getElementById('headerPre').style.display = 'none';
    document.getElementById('headerPost').style.display = 'block';
    showPage('inicioPost');
    initAllCarruseles();
    setTimeout(initBanner, 150);
}

function logout() {
    isLoggedIn = false;
    clearInterval(bannerInterval);
    document.getElementById('headerPre').style.display = 'block';
    document.getElementById('headerPost').style.display = 'none';
    showPage('bienvenida');
}

function toggleDropdown(e, dropdownId) {
    e.preventDefault();
    e.stopPropagation();
    const dropdown = document.getElementById(dropdownId);
    dropdown.classList.toggle('show');
    document.querySelectorAll('.dropdown.show').forEach(d => {
        if (d.id !== dropdownId) d.classList.remove('show');
    });
}
document.addEventListener('click', () => document.querySelectorAll('.dropdown.show').forEach(d => d.classList.remove('show')));

// ==================== CARRUSEL GENÉRICO ====================
const carouselPositions = {};
function slideCarousel(wrapperId, direction) {
    const wrapper = document.getElementById(wrapperId);
    if (!wrapper) return;
    const track = wrapper.querySelector('.carousel-track');
    if (!track) return;
    const cards = track.querySelectorAll('.card');
    if (cards.length === 0) return;
    const cardWidth = cards[0].offsetWidth + 14;
    const visibleWidth = wrapper.querySelector('.carousel-container').offsetWidth;
    const maxScroll = track.scrollWidth - visibleWidth;
    if (!carouselPositions[wrapperId]) carouselPositions[wrapperId] = 0;
    let newPos = carouselPositions[wrapperId] + direction * cardWidth * 2;
    newPos = Math.max(0, Math.min(newPos, maxScroll));
    carouselPositions[wrapperId] = newPos;
    track.style.transform = `translateX(-${newPos}px)`;
}

// ==================== IMÁGENES (alta resolución, sin pixelado) ====================
// Mapa de imágenes con tamaño 600x400 para verse bien en tarjetas y detalle
const imageMap = {
    'Estrategias de aprendizaje para el estudio dentro y fuera de línea': 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&h=400&fit=crop',
    'Administración del tiempo. El tiempo y yo': 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=600&h=400&fit=crop',
    'Educación financiera. Quiero ahorrar': 'https://images.unsplash.com/photo-1579621970588-a35d0e7ab9b6?w=600&h=400&fit=crop',
    'Gestión de emociones': 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=400&fit=crop',
    'Mis primeros pasos en la escritura académica': 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&h=400&fit=crop',
    'Introducción a las habilidades blandas': 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&h=400&fit=crop',
    'Mejora tu escritura. De la palabra al párrafo': 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=600&h=400&fit=crop',
    'Comunicación efectiva en entornos virtuales': 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop',
    'Pensamiento crítico y resolución de problemas': 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600&h=400&fit=crop',
    'Herramientas digitales para la productividad': 'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=600&h=400&fit=crop',
    'Guía para elaborar documentos académicos': 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&h=400&fit=crop',
    'Guía: Cita con estilo APA 7ª ed': 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop',
    'Estrategias de lectura': 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=400&fit=crop',
    'Edición de PDF': 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=600&h=400&fit=crop',
    'Elaboración de organizadores gráficos': 'https://images.unsplash.com/photo-1512758017271-d7b84c2113f1?w=600&h=400&fit=crop',
    'Elaboración de videos': 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=600&h=400&fit=crop',
    'Comunicación escrita': 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&h=400&fit=crop'
};

const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=600&h=400&fit=crop';

function getItemImage(title, type = 'course') {
    return imageMap[title] || DEFAULT_IMAGE;
}

function createCard(title, type = 'course', onClick) {
    const card = document.createElement('div');
    card.className = 'card';
    const imgSrc = getItemImage(title, type);
    card.innerHTML = `<img src="${imgSrc}" alt="${title}" loading="lazy"><div class="card-body"><h4>${title}</h4><button class="btn btn-primary btn-sm">Ver más</button></div>`;
    if (onClick) card.querySelector('button').addEventListener('click', onClick);
    return card;
}

function createCommunityCard(title) {
    const card = document.createElement('div');
    card.className = 'card';
    card.style.textAlign = 'center';
    card.style.padding = '14px';
    card.innerHTML = `<div style="width:60px;height:60px;border-radius:50%;background:#e0e0e0;margin:0 auto;display:flex;align-items:center;justify-content:center;font-size:1.8rem;"><i class="fas fa-users" style="color:#555;"></i></div><div class="card-body"><h4>${title}</h4></div>`;
    return card;
}

const cursosAF = [
    'Estrategias de aprendizaje para el estudio dentro y fuera de línea',
    'Administración del tiempo. El tiempo y yo',
    'Educación financiera. Quiero ahorrar',
    'Gestión de emociones',
    'Mis primeros pasos en la escritura académica',
    'Introducción a las habilidades blandas',
    'Mejora tu escritura. De la palabra al párrafo',
    'Comunicación efectiva en entornos virtuales',
    'Pensamiento crítico y resolución de problemas',
    'Herramientas digitales para la productividad'
];
const recursosRD = [
    'Guía para elaborar documentos académicos',
    'Guía: Cita con estilo APA 7ª ed',
    'Estrategias de lectura',
    'Edición de PDF',
    'Elaboración de organizadores gráficos',
    'Elaboración de videos',
    'Comunicación escrita'
];
const categorias = [
    'Inducción a la vida universitaria',
    'Preparación para el aprendizaje autogestivo',
    'Fortalecimiento académico',
    'Desarrollo integral y personal',
    'Actualización figuras académicas',
    'Profesionalización de servidores públicos'
];

function initAllCarruseles() {
    initCarruselInicioAF(); initCarruselInicioRD(); initCarruselInicioCOM();
    initCategoriasAF(); initCategoriasRD(); initCarruselComunidades(); initCarruselPerfilAF();
}

function initCarruselesOnPage(pageName) {
    if (pageName === 'inicioPost') initAllCarruseles();
    if (pageName === 'accionesFormativas') initCategoriasAF();
    if (pageName === 'recursosDidacticos') initCategoriasRD();
    if (pageName === 'comunidades') initCarruselComunidades();
    if (pageName === 'miPerfil') initCarruselPerfilAF();
}

function initCarruselInicioAF() {
    const track = document.getElementById('trackInicioAF');
    if (!track || track.children.length > 0) return;
    cursosAF.slice(0, 7).forEach(nombre => {
        track.appendChild(createCard(nombre, 'course', () => {
            document.getElementById('detalleCursoTitulo').textContent = nombre;
            document.getElementById('detalleCursoImg').src = getItemImage(nombre, 'course');
            showPage('detalleCurso');
        }));
    });
    track.style.transform = 'translateX(0)';
}
function initCarruselInicioRD() {
    const track = document.getElementById('trackInicioRD');
    if (!track || track.children.length > 0) return;
    recursosRD.slice(0, 7).forEach(nombre => {
        track.appendChild(createCard(nombre, 'resource', () => {
            document.getElementById('detalleRecursoTitulo').textContent = nombre;
            showPage('detalleRecurso');
        }));
    });
    track.style.transform = 'translateX(0)';
}
function initCarruselInicioCOM() {
    const track = document.getElementById('trackInicioCOM');
    if (!track || track.children.length > 0) return;
    ['Uso de TIC para el aprendizaje', 'Proyectos terminales', 'Escritura académica', 'Grupo 1-R 2026 Nutrición', 'Lectores UnADM', 'Foro de dudas UnADM'].forEach(nombre => {
        const card = createCommunityCard(nombre);
        card.addEventListener('click', () => { document.getElementById('comunidadNombre').textContent = nombre; showPage('detalleComunidad'); });
        track.appendChild(card);
    });
    track.style.transform = 'translateX(0)';
}
function initCategoriasAF() {
    const container = document.getElementById('categoriasAF');
    if (!container || container.children.length > 0) return;
    categorias.forEach((cat, idx) => {
        const section = document.createElement('div');
        section.innerHTML = `<h4 style="color:#333;margin:10px 0 4px;">${cat}</h4>`;
        const wrapper = document.createElement('div');
        wrapper.className = 'carousel-wrapper';
        wrapper.id = 'carouselAF_cat' + idx;
        const track = document.createElement('div');
        track.className = 'carousel-track';
        for (let i = 0; i < 5; i++) {
            const nombre = cursosAF[(idx * 5 + i) % cursosAF.length];
            track.appendChild(createCard(nombre, 'course', () => {
                document.getElementById('detalleCursoTitulo').textContent = nombre;
                document.getElementById('detalleCursoImg').src = getItemImage(nombre, 'course');
                showPage('detalleCurso');
            }));
        }
        const prev = document.createElement('button');
        prev.className = 'carousel-btn prev';
        prev.textContent = '◀';
        prev.onclick = () => slideCarousel('carouselAF_cat' + idx, -1);
        const next = document.createElement('button');
        next.className = 'carousel-btn next';
        next.textContent = '▶';
        next.onclick = () => slideCarousel('carouselAF_cat' + idx, 1);
        const carContainer = document.createElement('div');
        carContainer.className = 'carousel-container';
        carContainer.appendChild(track);
        wrapper.appendChild(prev);
        wrapper.appendChild(carContainer);
        wrapper.appendChild(next);
        section.appendChild(wrapper);
        container.appendChild(section);
    });
}
function initCategoriasRD() {
    const container = document.getElementById('categoriasRD');
    if (!container || container.children.length > 0) return;
    categorias.forEach((cat, idx) => {
        const section = document.createElement('div');
        section.innerHTML = `<h4 style="color:#333;margin:10px 0 4px;">${cat}</h4>`;
        const wrapper = document.createElement('div');
        wrapper.className = 'carousel-wrapper';
        wrapper.id = 'carouselRD_cat' + idx;
        const track = document.createElement('div');
        track.className = 'carousel-track';
        for (let i = 0; i < 5; i++) {
            const nombre = recursosRD[(idx * 5 + i) % recursosRD.length];
            track.appendChild(createCard(nombre, 'resource', () => {
                document.getElementById('detalleRecursoTitulo').textContent = nombre;
                showPage('detalleRecurso');
            }));
        }
        const prev = document.createElement('button');
        prev.className = 'carousel-btn prev';
        prev.textContent = '◀';
        prev.onclick = () => slideCarousel('carouselRD_cat' + idx, -1);
        const next = document.createElement('button');
        next.className = 'carousel-btn next';
        next.textContent = '▶';
        next.onclick = () => slideCarousel('carouselRD_cat' + idx, 1);
        const carContainer = document.createElement('div');
        carContainer.className = 'carousel-container';
        carContainer.appendChild(track);
        wrapper.appendChild(prev);
        wrapper.appendChild(carContainer);
        wrapper.appendChild(next);
        section.appendChild(wrapper);
        container.appendChild(section);
    });
}
function initCarruselComunidades() {
    const track = document.getElementById('trackComunidades');
    if (!track || track.children.length > 0) return;
    ['Uso de TIC para el aprendizaje', 'Proyectos terminales', 'Escritura académica', 'Grupo 1-R 2026 Nutrición', 'Lectores UnADM', 'Foro de dudas UnADM'].forEach(nombre => {
        const card = createCommunityCard(nombre);
        card.addEventListener('click', () => { document.getElementById('comunidadNombre').textContent = nombre; showPage('detalleComunidad'); });
        track.appendChild(card);
    });
    track.style.transform = 'translateX(0)';
}
function initCarruselPerfilAF() {
    const track = document.getElementById('trackPerfilAF');
    if (!track || track.children.length > 0) return;
    cursosAF.slice(0, 3).forEach(nombre => {
        track.appendChild(createCard(nombre, 'course', () => {
            document.getElementById('detalleCursoTitulo').textContent = nombre;
            document.getElementById('detalleCursoImg').src = getItemImage(nombre, 'course');
            showPage('detalleCurso');
        }));
    });
    track.style.transform = 'translateX(0)';
}

function setupSearch(inputId, suggestionsId, dataArray) {
    const input = document.getElementById(inputId);
    const suggestions = document.getElementById(suggestionsId);
    if (!input || !suggestions) return;
    input.addEventListener('input', function () {
        const val = this.value.toLowerCase().trim();
        suggestions.innerHTML = '';
        if (val.length < 2) { suggestions.style.display = 'none'; return; }
        const matches = dataArray.filter(i => i.toLowerCase().includes(val)).slice(0, 8);
        if (matches.length) {
            suggestions.style.display = 'block';
            matches.forEach(m => {
                const div = document.createElement('div');
                div.className = 'suggestion-item';
                div.textContent = m;
                div.addEventListener('click', () => { input.value = m; suggestions.style.display = 'none'; });
                suggestions.appendChild(div);
            });
        } else { suggestions.style.display = 'none'; }
    });
    input.addEventListener('blur', () => setTimeout(() => suggestions.style.display = 'none', 200));
}
setupSearch('searchAF', 'suggestionsAF', [...cursosAF, ...categorias]);
setupSearch('searchRD', 'suggestionsRD', [...recursosRD, ...categorias]);

document.addEventListener('DOMContentLoaded', () => {
    showPage('bienvenida');
    initCarruselInicioAF(); initCarruselInicioRD(); initCarruselInicioCOM();
});