
const images = document.querySelectorAll(".gallery img");
const filterButtons = document.querySelectorAll(".filters button");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-img");

const closeButton = document.getElementById("close");
const prevButton = document.getElementById("prev");
const nextButton = document.getElementById("next");

let visibleImages = [];
let currentIndex = 0;

// Open image in lightbox
function openLightbox(index) {
    currentIndex = index;
    lightboxImage.src = visibleImages[currentIndex].src;
    lightbox.classList.add("show");
}

// Display next image
function showNext() {
    currentIndex = (currentIndex + 1) % visibleImages.length;
    lightboxImage.src = visibleImages[currentIndex].src;
}

// Display previous image
function showPrevious() {
    currentIndex =
        (currentIndex - 1 + visibleImages.length) % visibleImages.length;

    lightboxImage.src = visibleImages[currentIndex].src;
}

// Image click event
images.forEach((image) => {
    image.addEventListener("click", () => {
        visibleImages = Array.from(images).filter(
            img => img.style.display !== "none"
        );

        const index = visibleImages.indexOf(image);
        openLightbox(index);
    });
});

// Close lightbox
closeButton.addEventListener("click", () => {
    lightbox.classList.remove("show");
});

// Next and previous buttons
nextButton.addEventListener("click", showNext);
prevButton.addEventListener("click", showPrevious);

// Close when clicking outside image
lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
        lightbox.classList.remove("show");
    }
});

// Category filtering
filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const category = button.dataset.filter;

        images.forEach((image) => {
            if (
                category === "all" ||
                image.dataset.category === category
            ) {
                image.style.display = "block";
            } else {
                image.style.display = "none";
            }
        });
    });
});

// Keyboard controls
document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("show")) return;

    if (event.key === "Escape") {
        lightbox.classList.remove("show");
    }

    if (event.key === "ArrowRight") {
        showNext();
    }

    if (event.key === "ArrowLeft") {
        showPrevious();
    }
});

