const slider = document.getElementById('slider');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const modal = document.getElementById('modal');
const modalImage = document.getElementById('modalImage');
const closeModalBtn = document.getElementById('closeModal');

let images = [];
let currentIndex = 0;

// Загружаем изображения с сервера
fetch('thumbs.php')
    .then(response => response.json())
    .then(data => {
        images = data;
        renderSlider();
    })
    .catch(error => {
        console.log(error);
        console.error('Ошибка загрузки изображений:', error);
        document.getElementById('slider').innerHTML = '<p>Не удалось загрузить изображения.</p>';
    });

function renderSlider() {
    slider.innerHTML = '';
    images.forEach((img, index) => {
        const slide = document.createElement('div');
        slide.className = 'slide';
        const imgEl = document.createElement('img');
        imgEl.src = img.thumb;
        imgEl.alt = `Слайд ${index + 1}`;
        imgEl.dataset.full = img.full;
        slide.appendChild(imgEl);
        slider.appendChild(slide);
    });

    // Добавляем обработчики кликов
    document.querySelectorAll('.slide img').forEach(img => {
        img.addEventListener('click', () => openModal(img.dataset.full));
    });

    // Добавляем обработчики свайпов
    let startX = 0;
    let isDragging = false;

    slider.addEventListener('touchstart', (e) => {
        isDragging = true;
        startX = e.touches[0].clientX;
    });

    slider.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        const moveX = e.touches[0].clientX;
        const diff = startX - moveX;
        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                currentIndex = (currentIndex + 1) % images.length;
            } else {
                currentIndex = (currentIndex - 1 + images.length) % images.length;
            }
            updateSlider();
            isDragging = false;
        }
    });

    slider.addEventListener('touchend', () => {
        isDragging = false;
    });
}

function updateSlider() {
    slider.style.transform = `translateX(-${currentIndex * 100}%)`;
}

function openModal(src) {
    modalImage.src = src;
    modal.style.display = 'block';
}

function closeModal() {
    modal.style.display = 'none';
}

prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updateSlider();
});

nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % images.length;
    updateSlider();
});

closeModalBtn.addEventListener('click', closeModal);

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});


