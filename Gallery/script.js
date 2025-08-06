let currentIndex = 0;
const imgs = document.querySelectorAll('.gallery-item img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

function openLightbox(img) {
    currentIndex = Array.from(imgs).indexOf(img);
    lightbox.style.display = "block";
    lightboxImg.src = img.src;
}

function closeLightbox() {
    lightbox.style.display = "none";
}

function changeimg(step) {
    currentIndex += step;
    if (currentIndex < 0) currentIndex = imgs.length - 1;
    if (currentIndex >= imgs.length) currentIndex = 0;
    lightboxImg.src = imgs[currentIndex].src;
}

// Filter function
function filterSelection(category) {
    const items = document.querySelectorAll(".gallery-item");
    items.forEach(item => {
        item.style.display = (category === 'all' || item.classList.contains(category)) ? "block" : "none";
    });
}
