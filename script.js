// Состояние приложения - центральный объект, хранящий все данные приложения
const state = {
    currentFilter: 'all', // Текущий активный фильтр ('all', 'nature', 'architecture', 'abstract')
    currentView: 'grid',  // Текущий вид отображения ('grid' или 'list')
    isLoading: true,      // Флаг загрузки данных (true - загружается, false - загружено)
    images: []            // Массив всех загруженных изображений
};

// Unsplash API ключ (публичный, для демо)
// ВАЖНО: Замените на свой реальный ключ от Unsplash для работоспособности API
const UNSPLASH_ACCESS_KEY = 'N1qxJZsvs2fQfC9S5s4C29HfmfuWPhFOMTqGdGmTQj0';

// Коллекции Unsplash по категориям (ID коллекций с Unsplash)
const UNSPLASH_COLLECTIONS = {
    nature: '1257282',      // ID коллекции "Природа"
    architecture: '317099',  // ID коллекции "Архитектура"
    abstract: '1114848'     // ID коллекции "Абстракция"
};

// Демо-данные (используются если API не работает или нет ключа)
// Демо-данные (используются если API не работает или нет ключа)
const DEMO_IMAGES = {
    nature: [
        {
            id: 'nature1',
            title: 'Горный пейзаж',
            description: 'Снежные вершины гор на закате. Природа в своем величии.',
            category: 'nature',
            date: '2024-03-15',
            urls: {
                regular: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&fit=crop',
                small: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&fit=crop'
            },
            user: { name: 'John Doe' }
        },
        {
            id: 'nature2',
            title: 'Лесная тропа',
            description: 'Тропинка, ведущая вглубь соснового леса.',
            category: 'nature',
            date: '2024-03-08',
            urls: {
                regular: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&fit=crop',
                small: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&fit=crop'
            },
            user: { name: 'Jane Smith' }
        },
        {
            id: 'nature3',
            title: 'Озеро в горах',
            description: 'Кристально чистая вода горного озера.',
            category: 'nature',
            date: '2024-03-01',
            urls: {
                regular: 'https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=800&fit=crop',
                small: 'https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=400&fit=crop'
            },
            user: { name: 'Mike Johnson' }
        },
        {
            id: 'nature4',
            title: 'Водопад',
            description: 'Мощный водопад в тропическом лесу.',
            category: 'nature',
            date: '2024-02-20',
            urls: {
                regular: 'https://images.unsplash.com/photo-1512273222628-4daea6e55abb?w=800&fit=crop',
                small: 'https://images.unsplash.com/photo-1512273222628-4daea6e55abb?w=400&fit=crop'
            },
            user: { name: 'Anna Wilson' }
        }
    ],
    architecture: [
        {
            id: 'arch1',
            title: 'Современная архитектура',
            description: 'Стеклянный небоскреб в деловом районе города.',
            category: 'architecture',
            date: '2024-03-10',
            urls: {
                regular: 'https://images.unsplash.com/photo-1487956382158-bb926046304a?w=800&fit=crop',
                small: 'https://images.unsplash.com/photo-1487956382158-bb926046304a?w=400&fit=crop'
            },
            user: { name: 'Robert Brown' }
        },
        {
            id: 'arch2',
            title: 'Старинный мост',
            description: 'Каменный мост через реку, построенный в XIX веке.',
            category: 'architecture',
            date: '2024-03-05',
            urls: {
                regular: 'https://images.unsplash.com/photo-1500316124030-4cffa46f10f0?w=800&fit=crop',
                small: 'https://images.unsplash.com/photo-1500316124030-4cffa46f10f0?w=400&fit=crop'
            },
            user: { name: 'Emily Davis' }
        },
        {
            id: 'arch3',
            title: 'Модерн библиотека',
            description: 'Современная библиотека с открытым пространством.',
            category: 'architecture',
            date: '2024-02-28',
            urls: {
                regular: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&fit=crop',
                small: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=400&fit=crop'
            },
            user: { name: 'Thomas Miller' }
        },
        {
            id: 'arch4',
            title: 'Оперный театр',
            description: 'Знаменитое архитектурное сооружение с уникальной крышей.',
            category: 'architecture',
            date: '2024-02-18',
            urls: {
                regular: 'https://images.unsplash.com/photo-1547821066-9e5c9c8b0c6d?w=800&fit=crop',
                small: 'https://images.unsplash.com/photo-1547821066-9e5c9c8b0c6d?w=400&fit=crop'
            },
            user: { name: 'Sarah Taylor' }
        }
    ],
    abstract: [
        {
            id: 'abs1',
            title: 'Абстрактная композиция',
            description: 'Геометрические формы и градиентные переходы.',
            category: 'abstract',
            date: '2024-03-12',
            urls: {
                regular: 'https://images.unsplash.com/photo-1550684376-efcbd6e3f031?w=800&fit=crop',
                small: 'https://images.unsplash.com/photo-1550684376-efcbd6e3f031?w=400&fit=crop'
            },
            user: { name: 'David Wilson' }
        },
        {
            id: 'abs2',
            title: 'Цифровой арт',
            description: 'Футуристическая абстракция с элементами кода.',
            category: 'abstract',
            date: '2024-03-14',
            urls: {
                regular: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&fit=crop',
                small: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&fit=crop'
            },
            user: { name: 'Lisa Anderson' }
        },
        {
            id: 'abs3',
            title: 'Цветовые волны',
            description: 'Плавные переходы цветов в абстрактной манере.',
            category: 'abstract',
            date: '2024-02-25',
            urls: {
                regular: 'https://images.unsplash.com/photo-1543857778-c4a1a569e1d8?w=800&fit=crop',
                small: 'https://images.unsplash.com/photo-1543857778-c4a1a569e1d8?w=400&fit=crop'
            },
            user: { name: 'James Martin' }
        },
        {
            id: 'abs4',
            title: 'Техно-арт',
            description: 'Абстракция, вдохновленная технологиями будущего.',
            category: 'abstract',
            date: '2024-02-15',
            urls: {
                regular: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&fit=crop',
                small: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&fit=crop'
            },
            user: { name: 'Karen Lee' }
        }
    ]
};

// Получение DOM-элементов для работы с ними в JavaScript
const galleryEl = document.getElementById('gallery'); // Контейнер галереи
const filterButtons = document.querySelectorAll('.btn-filter'); // Все кнопки фильтров
const viewButtons = document.querySelectorAll('.btn-view'); // Кнопки вида отображения
const showingCountEl = document.getElementById('showingCount'); // Элемент счетчика показанных фото
const totalCountEl = document.getElementById('totalCount'); // Элемент общего количества фото
const resetBtn = document.getElementById('resetBtn'); // Кнопка сброса фильтров
const emptyStateEl = document.getElementById('emptyState'); // Состояние "ничего не найдено"
const gridViewBtn = document.getElementById('gridViewBtn'); // Кнопка вида "сетка"
const listViewBtn = document.getElementById('listViewBtn'); // Кнопка вида "список"
const modalEl = document.getElementById('imageModal'); // Модальное окно
const modalCloseEl = document.getElementById('modalClose'); // Кнопка закрытия модального окна
const modalImageEl = document.getElementById('modalImage'); // Изображение в модальном окне
const modalTitleEl = document.getElementById('modalTitle'); // Заголовок в модальном окне
const modalDescriptionEl = document.getElementById('modalDescription'); // Описание в модальном окне
const modalCategoryEl = document.getElementById('modalCategory'); // Категория в модальном окне
const modalDateEl = document.getElementById('modalDate'); // Дата в модальном окне
const modalInfo = document.querySelector('.modal-info'); // Контейнер информации в модальном окне

// Инициализация приложения после полной загрузки DOM
document.addEventListener('DOMContentLoaded', function() {
    // Установим текущий год в футере
    document.getElementById('currentYear').textContent = new Date().getFullYear();
    
    // Покажем прелоадер (анимацию загрузки)
    showPreloader();
    
    // Загрузим изображения
    loadImages();
    
    // Назначим обработчики событий на элементы
    setupEventListeners();
});

// Показать прелоадер (анимацию загрузки)
function showPreloader() {
    galleryEl.innerHTML = `
        <div class="preloader">
            <div class="loader"></div>
            <p>Загружаем фотографии из Unsplash...</p>
        </div>
    `;
}

// Загрузка изображений
async function loadImages() {
    state.isLoading = true; // Устанавливаем флаг загрузки
    
    try {
        // Проверяем, установлен ли реальный ключ API
        if (UNSPLASH_ACCESS_KEY !== 'YOUR_ACCESS_KEY_HERE') {
            // Загружаем изображения из Unsplash API
            await loadFromUnsplashAPI();
        } else {
            // Используем демо-данные (режим fallback)
            useDemoImages();
        }
    } catch (error) {
        console.error('Ошибка загрузки изображений:', error);
        // В случае ошибки используем демо-данные
        useDemoImages();
    }
    
    state.isLoading = false; // Снимаем флаг загрузки
    renderGallery(); // Отображаем галерею
}

// Загрузка изображений с Unsplash API
async function loadFromUnsplashAPI() {
    const allImages = []; // Массив для всех изображений
    
    // Загружаем изображения для каждой категории по очереди
    for (const [category, collectionId] of Object.entries(UNSPLASH_COLLECTIONS)) {
        try {
            // Отправляем запрос к API Unsplash
            const response = await fetch(
                `https://api.unsplash.com/collections/${collectionId}/photos?per_page=4&client_id=${UNSPLASH_ACCESS_KEY}`
            );
            
            // Проверяем успешность ответа
            if (!response.ok) throw new Error(`Ошибка HTTP: ${response.status}`);
            
            // Парсим ответ в JSON
            const photos = await response.json();
            
            // Преобразуем данные Unsplash в наш формат
            const formattedPhotos = photos.map((photo, index) => ({
                id: `${category}${index + 1}`, // Создаем уникальный ID
                title: getDefaultTitle(category, index), // Генерируем заголовок
                description: getDefaultDescription(category, index), // Генерируем описание
                category: category, // Устанавливаем категорию
                date: getRandomDate(), // Генерируем случайную дату
                urls: {
                    regular: photo.urls.regular, // URL большого изображения
                    small: photo.urls.small // URL миниатюры
                },
                user: { name: photo.user.name } // Информация об авторе
            }));
            
            // Добавляем в общий массив
            allImages.push(...formattedPhotos);
        } catch (error) {
            console.warn(`Не удалось загрузить ${category}:`, error);
            // Если не удалось загрузить категорию, используем демо-данные для нее
            allImages.push(...DEMO_IMAGES[category]);
        }
    }
    
    // Сохраняем изображения в состояние приложения
    state.images = allImages;
    // Обновляем счетчик общего количества
    totalCountEl.textContent = allImages.length;
}

// Использовать демо-изображения (режим fallback)
function useDemoImages() {
    // Объединяем все демо-изображения в один массив
    const allImages = [
        ...DEMO_IMAGES.nature,
        ...DEMO_IMAGES.architecture,
        ...DEMO_IMAGES.abstract
    ];
    
    state.images = allImages;
    totalCountEl.textContent = allImages.length;
}

// Генерация заголовков по умолчанию для изображений
function getDefaultTitle(category, index) {
    const titles = {
        nature: ['Горный пейзаж', 'Лесная тропа', 'Озеро в горах', 'Водопад'],
        architecture: ['Современная архитектура', 'Старинный мост', 'Модерн библиотека', 'Оперный театр'],
        abstract: ['Абстрактная композиция', 'Цифровой арт', 'Цветовые волны', 'Техно-арт']
    };
    
    // Возвращаем заголовок по индексу или заглушку
    return titles[category][index] || 'Без названия';
}

// Генерация описаний по умолчанию для изображений
function getDefaultDescription(category, index) {
    const descriptions = {
        nature: [
            'Снежные вершины гор на закате. Природа в своем величии.',
            'Тропинка, ведущая вглубь соснового леса.',
            'Кристально чистая вода горного озера.',
            'Мощный водопад в тропическом лесу.'
        ],
        architecture: [
            'Стеклянный небоскреб в деловом районе города.',
            'Каменный мост через реку, построенный в XIX веке.',
            'Современная библиотека с открытым пространством.',
            'Знаменитое архитектурное сооружение с уникальной крышей.'
        ],
        abstract: [
            'Геометрические формы и градиентные переходы.',
            'Футуристическая абстракция с элементами кода.',
            'Плавные переходы цветов в абстрактной манере.',
            'Абстракция, вдохновленная технологиями будущего.'
        ]
    };
    
    return descriptions[category][index] || 'Описание отсутствует';
}

// Генерация случайной даты для изображений
function getRandomDate() {
    const start = new Date(2024, 0, 1); // Начальная дата: 1 января 2024
    const end = new Date(); // Конечная дата: сегодня
    // Генерируем случайную дату между start и end
    const randomDate = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
    
    return randomDate.toISOString().split('T')[0]; // Формат YYYY-MM-DD
}

// Настройка обработчиков событий для всех интерактивных элементов
function setupEventListeners() {
    // Обработчики для кнопок фильтров
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter'); // Получаем тип фильтра
            setFilter(filter); // Устанавливаем фильтр
        });
    });
    
    // Обработчик для кнопки вида "сетка"
    gridViewBtn.addEventListener('click', function() {
        setView('grid'); // Устанавливаем вид "сетка"
    });
    
    // Обработчик для кнопки вида "список"
    listViewBtn.addEventListener('click', function() {
        setView('list'); // Устанавливаем вид "список"
    });
    
    // Обработчик для кнопки сброса фильтров
    resetBtn.addEventListener('click', function() {
        setFilter('all'); // Сбрасываем фильтр на "все"
        setView('grid'); // Устанавливаем вид по умолчанию
        
        // Обновляем визуальное состояние кнопок фильтров
        filterButtons.forEach(btn => {
            if (btn.getAttribute('data-filter') === 'all') {
                btn.classList.add('active'); // Активируем кнопку "все"
            } else {
                btn.classList.remove('active'); // Деактивируем остальные
            }
        });
    });
    
    // Обработчик закрытия модального окна по кнопке
    modalCloseEl.addEventListener('click', function() {
        modalEl.style.display = 'none'; // Скрываем модальное окно
    });
    
    // Закрытие модального окна по клику вне контента
    modalEl.addEventListener('click', function(e) {
        if (e.target === modalEl) { // Проверяем, кликнули ли на фон
            modalEl.style.display = 'none';
        }
    });
    
    // Закрытие модального окна по клавише ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modalEl.style.display === 'flex') {
            modalEl.style.display = 'none';
        }
    });
}

// Установка активного фильтра
function setFilter(filter) {
    state.currentFilter = filter; // Обновляем состояние
    
    // Обновить активные кнопки фильтров (визуальное состояние)
    filterButtons.forEach(button => {
        if (button.getAttribute('data-filter') === filter) {
            button.classList.add('active'); // Добавляем класс активной кнопке
        } else {
            button.classList.remove('active'); // Удаляем класс у неактивных
        }
    });
    
    // Перерисовываем галерею с новым фильтром
    renderGallery();
}

// Установка вида отображения (сетка или список)
function setView(view) {
    state.currentView = view; // Обновляем состояние
    
    // Обновляем класс галереи для CSS-стилей
    if (view === 'list') {
        galleryEl.classList.add('list-view'); // Добавляем класс для вида "список"
        listViewBtn.classList.add('active'); // Активируем кнопку "список"
        gridViewBtn.classList.remove('active'); // Деактивируем кнопку "сетка"
    } else {
        galleryEl.classList.remove('list-view'); // Удаляем класс вида "список"
        gridViewBtn.classList.add('active'); // Активируем кнопку "сетка"
        listViewBtn.classList.remove('active'); // Деактивируем кнопку "список"
    }
    
    // Перерисовываем галерею
    renderGallery();
}

// Получение читаемого названия категории (для отображения пользователю)
function getCategoryName(category) {
    const categories = {
        'nature': 'Природа',
        'architecture': 'Архитектура',
        'abstract': 'Абстракция'
    };
    return categories[category] || category; // Возвращаем название или исходное значение
}

// Открытие модального окна с изображением
function openModal(image) {
    // Заполняем данные в модальном окне
    modalImageEl.src = image.urls.regular; // Устанавливаем URL большого изображения
    modalImageEl.alt = image.title; // Устанавливаем альтернативный текст
    modalTitleEl.textContent = image.title; // Устанавливаем заголовок
    modalDescriptionEl.textContent = image.description; // Устанавливаем описание
    modalCategoryEl.textContent = getCategoryName(image.category); // Устанавливаем категорию
    
    // Форматирование даты в читаемый вид
    const date = new Date(image.date);
    modalDateEl.textContent = date.toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
    
    // Добавляем информацию об авторе, если она есть
    if (image.user && image.user.name) {
        const authorInfo = document.createElement('p');
        authorInfo.innerHTML = `<strong>Автор:</strong> ${image.user.name}`;
        
        // Удаляем предыдущую информацию об авторе, если есть
        const existingAuthor = modalInfo.querySelector('p:last-child');
        if (existingAuthor && existingAuthor.textContent.includes('Автор')) {
            existingAuthor.remove();
        }
        
        modalInfo.appendChild(authorInfo); // Добавляем информацию об авторе
    }
    
    modalEl.style.display = 'flex'; // Показываем модальное окно
}

// Обработка ошибок загрузки изображений
function handleImageError(imgElement, image) {
    console.warn(`Не удалось загрузить изображение: ${image.urls.small}`);
    
    // Создаем заглушку для изображения, которое не загрузилось
    imgElement.style.background = 'linear-gradient(135deg, #f5f5f5 0%, #e0e0e0 100%)';
    imgElement.style.display = 'flex';
    imgElement.style.alignItems = 'center';
    imgElement.style.justifyContent = 'center';
    imgElement.innerHTML = `
        <div style="text-align: center; color: #888;">
            <i class="fas fa-image" style="font-size: 2rem; margin-bottom: 10px;"></i>
            <p style="font-size: 0.9rem;">${image.title}</p>
        </div>
    `;
}

// Основная функция рендеринга галереи
function renderGallery() {
    // Фильтруем изображения по текущему фильтру
    const filteredImages = state.currentFilter === 'all' 
        ? state.images // Если фильтр "все" - берем все изображения
        : state.images.filter(img => img.category === state.currentFilter); // Иначе фильтруем по категории
    
    // Показать/скрыть состояние "ничего не найдено"
    if (filteredImages.length === 0) {
        emptyStateEl.style.display = 'block'; // Показываем сообщение "ничего не найдено"
        galleryEl.style.display = 'none'; // Скрываем галерею
    } else {
        emptyStateEl.style.display = 'none'; // Скрываем сообщение
        galleryEl.style.display = 'grid'; // Показываем галерею
    }
    
    // Обновляем счетчик показанных фотографий
    showingCountEl.textContent = filteredImages.length;
    
    // Очищаем галерею перед перерисовкой
    galleryEl.innerHTML = '';
    
    // Создаем и добавляем карточки для каждого изображения
    filteredImages.forEach(image => {
        const card = document.createElement('div');
        card.className = 'card';
        
        // Шаблон карточки изображения
        card.innerHTML = `
            <div class="card-image-container">
                <img src="${image.urls.small}" 
                     alt="${image.title}" 
                     class="card-image loading"
                     data-regular="${image.urls.regular}"
                     onerror="handleImageError(this, ${JSON.stringify(image).replace(/"/g, '&quot;')})">
            </div>
            <div class="card-content">
                <div>
                    <h3 class="card-title">${image.title}</h3>
                    <p class="card-description">${image.description}</p>
                </div>
                <div class="card-footer">
                    <span class="card-category">${getCategoryName(image.category)}</span>
                    <button class="card-btn" data-id="${image.id}">Подробнее</button>
                </div>
            </div>
        `;
        
        // Обработчик клика на кнопку "Подробнее"
        const detailBtn = card.querySelector('.card-btn');
        detailBtn.addEventListener('click', function() {
            openModal(image); // Открываем модальное окно с изображением
        });
        
        // Обработчик клика на изображение
        const imgContainer = card.querySelector('.card-image-container');
        imgContainer.addEventListener('click', function() {
            openModal(image); // Открываем модальное окно с изображением
        });
        
        // Обработка успешной загрузки изображения
        const imgElement = card.querySelector('.card-image');
        imgElement.addEventListener('load', function() {
            this.classList.remove('loading'); // Удаляем класс загрузки
        });
        
        // Добавляем карточку в галерею
        galleryEl.appendChild(card);
    });
    
    // Предзагрузка изображений в высоком качестве для быстрого открытия модального окна
    if (!state.isLoading) {
        preloadModalImages(filteredImages);
    }
}

// Предзагрузка изображений для модального окна
function preloadModalImages(images) {
    images.forEach(image => {
        const img = new Image(); // Создаем новый объект Image
        img.src = image.urls.regular; // Загружаем изображение в высоком качестве
    });
}