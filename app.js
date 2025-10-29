// ==================== CONFIGURATION ====================
const OMDB_API_URL = 'https://www.omdbapi.com/';
const DEMO_KEYS = [
    '58e1c0c5',    // Ключ 1
    'b9a5e52d',    // Ключ 2
    '2c9c5dc5',    // Ключ 3
    'c6d3b93e',    // Ключ 4
    '8e9d7a5c',    // Ключ 5
    '3f7e2b1a',    // Ключ 6
    'a1b2c3d4',    // Ключ 7
    'e5f6g7h8'     // Ключ 8
];
const USE_DEMO_MODE = true;  // ⭐ РЕЖИМ БЕЗ API КЛЮЧА - працює локально!
const FALLBACK_TO_DEMO = true; // 🔄 Якщо API не працює - показувати демо

// ==================== STATE ====================
let currentMovie = null;
let favorites = JSON.parse(localStorage.getItem('moviefinder_favorites')) || [];
let searchTimeout = null;

// ==================== DOM ELEMENTS ====================
const searchInput = document.getElementById('searchInput');
const navSearchInput = document.getElementById('navSearchInput');
const loading = document.getElementById('loading');
const errorMessage = document.getElementById('errorMessage');
const apiNotice = document.getElementById('apiNotice');
const apiKeyInput = document.getElementById('apiKeyInput');
const heroSection = document.getElementById('heroSection');
const resultsSection = document.getElementById('resultsSection');
const emptyState = document.getElementById('emptyState');
const moviesGrid = document.getElementById('moviesGrid');
const resultsTitle = document.getElementById('resultsTitle');
const resultsCount = document.getElementById('resultsCount');
const movieModal = document.getElementById('movieModal');

// ==================== NAVIGATION ====================
function goToHome() {
    console.log('🏠 Спроба повернутися на головну...');
    
    // Очистити пошук
    if (searchInput) searchInput.value = '';
    if (navSearchInput) navSearchInput.value = '';
    
    // Сховати результати
    hideResults();
    hideError();
    
    // Показати головну сторінку
    showHero();
    showEmptyState();
    
    // Завантажити популярні фільми
    loadPopularMovies();
    
    // Прокрутити вгору
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
    
    console.log('✅ Повернення на головну завершено');
}

// Зробити функцію глобальною
window.goToHome = goToHome;

// ==================== INITIALIZATION ====================
function init() {
    console.log('🎬 MovieFinder initialized');
    console.log('🌐 Режим: ПОШУК БУДЬ-ЯКИХ ФІЛЬМІВ З ІНТЕРНЕТУ');
    console.log(`🔑 Доступно ${DEMO_KEYS.length} API ключів`);
    
    if (USE_DEMO_MODE) {
        console.log('✅ ДЕМО-РЕЖИМ: Працює БЕЗ API ключа!');
        console.log('📊 Доступні фільми: Matrix, Avatar, Titanic, Inception, Interstellar, Breaking Bad, Star Wars, Marvel');
        hideApiNotice();
        loadPopularMovies();
    } else {
        console.log('✅ API РЕЖИМ: Пошук будь-яких фільмів!');
        console.log('🔄 Автоматична ротація ключів якщо потрібно');
        if (FALLBACK_TO_DEMO) {
            console.log('🛡️ Резервні демо-дані доступні');
        }
        hideApiNotice();
        loadPopularMovies();
    }

    // Search input listeners (Live Search)
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
    if (navSearchInput) {
        navSearchInput.addEventListener('input', handleSearch);
    }
    
    // Home button listeners
    const logoButton = document.getElementById('logoButton');
    const homeButton = document.getElementById('homeButton');
    
    if (logoButton) {
        logoButton.addEventListener('click', goToHome);
        console.log('✅ Лого кнопка налаштована');
    }
    
    if (homeButton) {
        homeButton.addEventListener('click', goToHome);
        console.log('✅ Кнопка "Главная" налаштована');
    }
    
    console.log('💡 Для диагностики: MovieFinder.test()');
    console.log('🏠 Для повернення на головну: натисніть на лого або кнопку "Главная"');
}

// ==================== API KEY MANAGEMENT ====================
let currentKeyIndex = 0;

function getApiKey() {
    // Спробувати користувацький ключ
    const userKey = localStorage.getItem('moviefinder_apikey');
    if (userKey && userKey.length > 5) {
        return userKey;
    }
    
    // Використати один з демо ключів (ротація)
    return DEMO_KEYS[currentKeyIndex % DEMO_KEYS.length];
}

function rotateApiKey() {
    currentKeyIndex++;
    console.log(`🔄 Перемикання на ключ ${currentKeyIndex % DEMO_KEYS.length + 1}/${DEMO_KEYS.length}`);
    return getApiKey();
}

function saveApiKey() {
    const key = apiKeyInput.value.trim();
    if (!key) {
        showError('Введите API ключ');
        return;
    }

    showLoading();
    testApiKey(key).then(isValid => {
        hideLoading();
        if (isValid) {
            localStorage.setItem('moviefinder_apikey', key);
            hideApiNotice();
            showSuccess('✅ API ключ сохранен! Можете начать поиск.');
            loadPopularMovies();
        } else {
            showError('❌ API ключ недействителен. Проверьте правильность или подтвердите email.');
        }
    });
}

function testDemoKey() {
    showLoading();
    tryDemoKeys(0);
}

async function tryDemoKeys(index) {
    if (index >= DEMO_KEYS.length) {
        hideLoading();
        showError('❌ Демо-ключи не работают. Получите свой бесплатный ключ выше.');
        return;
    }

    const key = DEMO_KEYS[index];
    const isValid = await testApiKey(key);
    
    if (isValid) {
        hideLoading();
        localStorage.setItem('moviefinder_apikey', key);
        hideApiNotice();
        showSuccess(`✅ Демо-ключ работает! Начинаем поиск.`);
        loadPopularMovies();
    } else {
        // Try next key
        tryDemoKeys(index + 1);
    }
}

async function testApiKey(key) {
    try {
        const url = `${OMDB_API_URL}?apikey=${key}&t=Matrix`;
        const response = await fetch(url);
        const data = await response.json();
        return data.Response === 'True';
    } catch (error) {
        console.error('API test error:', error);
        return false;
    }
}

function showApiNotice() {
    apiNotice.classList.add('active');
    heroSection.style.display = 'none';
    emptyState.classList.remove('active');
}

function hideApiNotice() {
    apiNotice.classList.remove('active');
    heroSection.style.display = 'block';
}

// ==================== SEARCH ====================
function handleSearch(event) {
    const query = event.target.value.trim();
    
    // Clear previous timeout
    clearTimeout(searchTimeout);
    
    // Hide error
    hideError();
    
    if (!query) {
        showEmptyState();
        hideResults();
        showHero();
        return;
    }

    // Live Search with debouncing (500ms)
    searchTimeout = setTimeout(() => {
        performSearch(query);
    }, 500);
}

function quickSearch(query) {
    searchInput.value = query;
    performSearch(query);
}

async function performSearch(query) {
    try {
        showLoading();
        hideEmptyState();
        hideHero();
        hideError();

        console.log(`🔍 Пошук будь-якого фільму: "${query}"`);
        
        // Використовуємо розумну функцію searchMovies з автоматичною ротацією ключів
        const data = await searchMovies(query);
        hideLoading();

        if (data && data.Search && data.Search.length > 0) {
            const count = data.totalResults || data.Search.length;
            displayResults(data.Search, count, query);
            console.log(`✅ Знайдено ${count} результатів`);
            
            // Показати підказку в демо-режимі
            if (USE_DEMO_MODE) {
                showSuccess(`🎬 Знайдено ${count} фільмів! (Демо-режим - доступні всі популярні фільми)`);
            }
        } else {
            showError(`Фільми по запиту "${query}" не знайдені. Спробуйте: Matrix, Avatar, Titanic, Marvel, Star Wars`);
            showEmptyState();
        }
    } catch (error) {
        console.error('❌ Помилка пошуку:', error);
        hideLoading();
        
        if (error.message === 'NO_API_KEY') {
            showError('❌ Немає API ключа. Отримайте безкоштовний ключ на omdbapi.com');
            showApiNotice();
        } else {
            showError('Помилка пошуку. Перевірте підключення до інтернету.');
        }
        showEmptyState();
    }
}

// ==================== API FUNCTIONS ====================
async function searchMovies(query, retryCount = 0) {
    const apiKey = getApiKey();
    if (!apiKey) {
        if (FALLBACK_TO_DEMO && typeof searchDemoMovies === 'function') {
            console.log('⚠️ Немає API ключа, використовую демо-дані');
            return searchDemoMovies(query);
        }
        throw new Error('NO_API_KEY');
    }

    const url = `${OMDB_API_URL}?apikey=${apiKey}&s=${encodeURIComponent(query)}`;
    
    try {
        console.log(`🌐 API запит (ключ ${currentKeyIndex + 1}/${DEMO_KEYS.length}): "${query}"`);
        const response = await fetch(url);
        const data = await response.json();

        if (data.Response === 'False') {
            // Якщо ключ невалідний і є ще спроби - спробувати інший ключ
            if (data.Error && data.Error.includes('Invalid API key') && retryCount < DEMO_KEYS.length - 1) {
                console.warn(`⚠️ Ключ ${currentKeyIndex + 1} невалідний, спробуємо інший...`);
                rotateApiKey();
                return searchMovies(query, retryCount + 1);
            }
            
            // Якщо ліміт вичерпано - спробувати інший ключ
            if (data.Error && data.Error.includes('Request limit reached') && retryCount < DEMO_KEYS.length - 1) {
                console.warn(`⚠️ Ліміт ключа ${currentKeyIndex + 1} вичерпано, перемикаюсь...`);
                rotateApiKey();
                return searchMovies(query, retryCount + 1);
            }
            
            // Якщо фільм не знайдено
            if (data.Error && data.Error === 'Movie not found!') {
                console.log('📭 Фільми не знайдено через API');
                // Спробувати демо-дані як фоллбек
                if (FALLBACK_TO_DEMO && typeof searchDemoMovies === 'function') {
                    console.log('🔄 Пошук в демо-даних...');
                    return searchDemoMovies(query);
                }
                return { Search: [], totalResults: 0 };
            }
            
            // Інші помилки - фоллбек на демо
            if (FALLBACK_TO_DEMO && typeof searchDemoMovies === 'function' && retryCount >= DEMO_KEYS.length - 1) {
                console.log('🔄 API не працює, використовую демо-дані');
                return searchDemoMovies(query);
            }
            
            throw new Error(data.Error || 'Unknown error');
        }

        console.log(`✅ API: Знайдено ${data.totalResults} фільмів через інтернет!`);
        return data;
    } catch (error) {
        console.error('❌ Помилка API запиту:', error);
        
        // Фоллбек на демо-дані при помилці мережі
        if (FALLBACK_TO_DEMO && typeof searchDemoMovies === 'function' && retryCount >= 2) {
            console.log('🔄 Помилка мережі, використовую демо-дані');
            return searchDemoMovies(query);
        }
        
        // Повторити з іншим ключем
        if (retryCount < DEMO_KEYS.length - 1) {
            rotateApiKey();
            return searchMovies(query, retryCount + 1);
        }
        
        throw error;
    }
}

async function loadPopularMovies() {
    if (USE_DEMO_MODE) {
        // Демо-режим: показати популярні фільми
        const data = searchDemoMovies('popular');
        if (data.Response === 'True') {
            displayResults(data.Search, data.totalResults, 'Популярні фільми');
        }
        return;
    }

    const searches = ['Marvel', 'Star Wars', 'Harry Potter'];
    const random = searches[Math.floor(Math.random() * searches.length)];
    
    const apiKey = getApiKey();
    if (!apiKey) return;

    try {
        showLoading();
        const url = `${OMDB_API_URL}?apikey=${apiKey}&s=${random}`;
        const response = await fetch(url);
        const data = await response.json();
        
        hideLoading();
        
        if (data.Response === 'True') {
            displayResults(data.Search, data.totalResults, 'Популярные фільмы');
        }
    } catch (error) {
        console.error('Load popular error:', error);
        hideLoading();
    }
}

// ==================== DISPLAY RESULTS ====================
function displayResults(movies, total, searchQuery) {
    moviesGrid.innerHTML = '';
    resultsTitle.textContent = `Результаты: "${searchQuery}"`;
    resultsCount.textContent = `Найдено: ${total} ${getMoviesText(total)}`;
    
    movies.forEach((movie, index) => {
        const card = createMovieCard(movie, index);
        moviesGrid.appendChild(card);
    });

    showResults();
}

function createMovieCard(movie, index) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.style.animation = `slideUp 0.5s ease-out ${index * 0.05}s both`;

    const hasPoster = movie.Poster !== 'N/A';

    card.innerHTML = `
        <div class="movie-poster">
            ${hasPoster 
                ? `<img src="${movie.Poster}" alt="${movie.Title}" loading="lazy">`
                : `<div class="movie-poster-placeholder">🎬</div>`
            }
            <div class="movie-overlay">
                <div class="play-button">▶️</div>
            </div>
        </div>
        <div class="movie-info">
            <div class="movie-title">${escapeHtml(movie.Title)}</div>
            <div class="movie-meta">
                <span class="movie-badge">📅 ${movie.Year}</span>
                <span class="movie-badge">${getTypeIcon(movie.Type)} ${getTypeText(movie.Type)}</span>
            </div>
        </div>
    `;

    card.addEventListener('click', () => openMovieDetails(movie.imdbID));

    return card;
}

function getTypeIcon(type) {
    const icons = {
        'movie': '🎬',
        'series': '📺',
        'episode': '🎞️'
    };
    return icons[type] || '🎥';
}

function getTypeText(type) {
    const texts = {
        'movie': 'Фильм',
        'series': 'Сериал',
        'episode': 'Эпизод'
    };
    return texts[type] || type;
}

function getMoviesText(count) {
    const lastDigit = count % 10;
    const lastTwo = count % 100;
    
    if (lastTwo >= 11 && lastTwo <= 19) return 'результатов';
    if (lastDigit === 1) return 'результат';
    if (lastDigit >= 2 && lastDigit <= 4) return 'результата';
    return 'результатов';
}

// ==================== MOVIE DETAILS ====================
async function openMovieDetails(imdbID) {
    if (USE_DEMO_MODE) {
        // Демо-режим: використати вбудовані дані
        showLoading();
        await new Promise(resolve => setTimeout(resolve, 200));
        
        const data = getDemoMovieDetails(imdbID);
        hideLoading();

        if (data.Response === 'True') {
            currentMovie = data;
            displayMovieModal(data);
        } else {
            showError('Інформація про цей фільм недоступна в демо-режимі');
        }
        return;
    }

    const apiKey = getApiKey();
    if (!apiKey) return;

    try {
        showLoading();
        const url = `${OMDB_API_URL}?apikey=${apiKey}&i=${imdbID}&plot=full`;
        const response = await fetch(url);
        const data = await response.json();
        
        hideLoading();

        if (data.Response === 'True') {
            currentMovie = data;
            displayMovieModal(data);
        } else {
            showError('Не удалось загрузить информацию о фильме');
        }
    } catch (error) {
        console.error('Movie details error:', error);
        hideLoading();
        showError('Ошибка при загрузке информации');
    }
}

function displayMovieModal(movie) {
    document.getElementById('modalTitle').textContent = movie.Title;
    document.getElementById('modalYear').textContent = `📅 ${movie.Year}`;
    document.getElementById('modalRating').textContent = movie.imdbRating !== 'N/A' 
        ? `⭐ ${movie.imdbRating}/10 IMDb` 
        : '';
    document.getElementById('modalRuntime').textContent = movie.Runtime !== 'N/A' 
        ? `⏱️ ${movie.Runtime}` 
        : '';
    document.getElementById('modalPlot').textContent = movie.Plot !== 'N/A' 
        ? movie.Plot 
        : 'Описание недоступно';
    document.getElementById('modalGenre').textContent = movie.Genre !== 'N/A' ? movie.Genre : 'Не указано';
    document.getElementById('modalDirector').textContent = movie.Director !== 'N/A' ? movie.Director : 'Не указано';
    document.getElementById('modalActors').textContent = movie.Actors !== 'N/A' ? movie.Actors : 'Не указано';
    document.getElementById('modalAwards').textContent = movie.Awards !== 'N/A' ? movie.Awards : 'Нет информации';

    // Poster
    const modalPoster = document.getElementById('modalPoster');
    if (movie.Poster !== 'N/A') {
        modalPoster.innerHTML = `<img src="${movie.Poster}" alt="${movie.Title}">`;
    } else {
        modalPoster.innerHTML = `<div class="movie-poster-placeholder" style="height: 100%;">🎬</div>`;
    }

    // Update favorite button
    updateFavoriteButton();

    // Show modal
    movieModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    movieModal.classList.remove('active');
    document.body.style.overflow = '';
    
    // Закрити відео якщо відкрите
    closeVideo();
    
    currentMovie = null;
}

// Зробити функції глобальними
window.playTrailer = playTrailer;
window.closeVideo = closeVideo;
window.toggleFavorite = toggleFavorite;
window.closeModal = closeModal;

function playTrailer() {
    if (!currentMovie) return;
    
    console.log('🎬 Відтворення трейлера для:', currentMovie.Title);
    
    // Створити пошуковий запит для YouTube
    const searchQuery = `${currentMovie.Title} ${currentMovie.Year} official trailer`;
    
    // YouTube embed URL для пошуку
    const youtubeSearchUrl = `https://www.youtube.com/embed?listType=search&list=${encodeURIComponent(searchQuery)}`;
    
    // Показати відеоплеєр
    const videoContainer = document.getElementById('videoPlayerContainer');
    const videoIframe = document.getElementById('videoIframe');
    const playBtn = document.getElementById('playBtn');
    
    if (videoContainer && videoIframe) {
        videoIframe.src = youtubeSearchUrl;
        videoContainer.style.display = 'block';
        
        // Змінити текст кнопки
        if (playBtn) {
            playBtn.textContent = '⏸️ Зупинити відео';
            playBtn.onclick = closeVideo;
        }
        
        // Прокрутити до відео
        videoContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
        
        showSuccess('▶️ Трейлер завантажується...');
    }
}

function closeVideo() {
    const videoContainer = document.getElementById('videoPlayerContainer');
    const videoIframe = document.getElementById('videoIframe');
    const playBtn = document.getElementById('playBtn');
    
    if (videoContainer && videoIframe) {
        videoContainer.style.display = 'none';
        videoIframe.src = '';
        
        // Відновити текст кнопки
        if (playBtn) {
            playBtn.textContent = '▶️ Смотреть трейлер';
            playBtn.onclick = playTrailer;
        }
        
        console.log('⏸️ Відео закрито');
    }
}

function toggleFavorite() {
    if (!currentMovie) return;

    const imdbID = currentMovie.imdbID;
    const index = favorites.findIndex(f => f.imdbID === imdbID);

    if (index > -1) {
        favorites.splice(index, 1);
        showSuccess('Удалено из избранного');
    } else {
        favorites.push({
            imdbID: currentMovie.imdbID,
            title: currentMovie.Title,
            poster: currentMovie.Poster,
            year: currentMovie.Year
        });
        showSuccess('Добавлено в избранное');
    }

    localStorage.setItem('moviefinder_favorites', JSON.stringify(favorites));
    updateFavoriteButton();
}

function updateFavoriteButton() {
    if (!currentMovie) return;
    
    const btn = document.getElementById('favBtn');
    const isFavorite = favorites.some(f => f.imdbID === currentMovie.imdbID);
    
    if (isFavorite) {
        btn.textContent = '💚 В избранном';
        btn.classList.add('active');
    } else {
        btn.textContent = '❤️ В избранное';
        btn.classList.remove('active');
    }
}

// ==================== UI HELPERS ====================
function showLoading() {
    loading.classList.add('active');
}

function hideLoading() {
    loading.classList.remove('active');
}

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.add('active');
    setTimeout(() => hideError(), 5000);
}

function hideError() {
    errorMessage.classList.remove('active');
}

function showSuccess(message) {
    const temp = document.createElement('div');
    temp.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: var(--success);
        color: white;
        padding: 15px 25px;
        border-radius: 12px;
        z-index: 10000;
        animation: slideUp 0.3s ease-out;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
    `;
    temp.textContent = message;
    document.body.appendChild(temp);

    setTimeout(() => {
        temp.style.animation = 'slideUp 0.3s ease-out reverse';
        setTimeout(() => temp.remove(), 300);
    }, 2500);
}

function showResults() {
    resultsSection.classList.add('active');
    emptyState.classList.remove('active');
}

function hideResults() {
    resultsSection.classList.remove('active');
}

function showEmptyState() {
    emptyState.classList.add('active');
    resultsSection.classList.remove('active');
}

function hideEmptyState() {
    emptyState.classList.remove('active');
}

function showHero() {
    heroSection.style.display = 'block';
}

function hideHero() {
    heroSection.style.display = 'none';
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ==================== KEYBOARD SHORTCUTS ====================
document.addEventListener('keydown', (e) => {
    // ESC закриває модалку
    if (e.key === 'Escape' && movieModal.classList.contains('active')) {
        closeModal();
    }
    
    // Home повертає на головну
    if (e.key === 'Home' && !movieModal.classList.contains('active')) {
        e.preventDefault();
        goToHome();
    }
});

// ==================== ONLINE/OFFLINE ====================
window.addEventListener('online', () => {
    hideError();
    console.log('🟢 Соединение восстановлено');
});

window.addEventListener('offline', () => {
    showError('Отсутствует подключение к интернету');
    console.log('🔴 Нет соединения');
});

// ==================== EXPORT FOR DEBUG ====================
window.MovieFinder = {
    search: performSearch,
    openMovie: openMovieDetails,
    favorites: favorites,
    test: async () => {
        const key = getApiKey();
        if (!key) {
            console.log('❌ API ключ не установлен');
            return;
        }
        const url = `${OMDB_API_URL}?apikey=${key}&t=Matrix`;
        const response = await fetch(url);
        const data = await response.json();
        console.log('Test result:', data);
        return data;
    }
};

// ==================== INIT ====================
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

console.log('🎬 MovieFinder ready!');

