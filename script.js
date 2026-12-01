/* =========================
   SLIDE NAVIGATION
========================= */

const slides = document.querySelectorAll(".slide");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const currentSlide =
    document.getElementById("currentSlide");

const totalSlides =
    document.getElementById("totalSlides");

const progressBar =
    document.getElementById("progressBar");

let currentIndex = 0;

let isAnimating = false;

const transitionDuration = 450;


/* =========================
   TOTAL SLIDE
========================= */

totalSlides.textContent =
    String(slides.length).padStart(2, "0");


/* =========================
   UPDATE UI
========================= */

function updateSlideInfo(index) {

    /* Nomor slide */

    currentSlide.textContent =
        String(index + 1).padStart(2, "0");


    /* Progress */

    const progress =
        ((index + 1) / slides.length) * 100;

    progressBar.style.width =
        `${progress}%`;


    /* Button state */

    prevBtn.disabled =
        index === 0;

    nextBtn.disabled =
        index === slides.length - 1;


    /* Browser title */

    document.title =
        `Typography — Slide ${String(index + 1).padStart(2, "0")}`;
}


/* =========================
   SHOW SLIDE
========================= */

function showSlide(index, direction = "next", animate = true) {

    if (
        index < 0 ||
        index >= slides.length ||
        index === currentIndex
    ) {
        return;
    }


    if (isAnimating) {
        return;
    }


    const current =
        slides[currentIndex];

    const target =
        slides[index];


    /* Update immediately */

    updateSlideInfo(index);


    /* No animation */

    if (!animate) {

        slides.forEach((slide) => {

            slide.classList.remove(
                "active",
                "enter-next",
                "enter-prev",
                "exit-next",
                "exit-prev"
            );

        });

        target.classList.add("active");

        currentIndex = index;

        return;
    }


    isAnimating = true;


    /* Remove old transition classes */

    slides.forEach((slide) => {

        slide.classList.remove(
            "enter-next",
            "enter-prev",
            "exit-next",
            "exit-prev"
        );

    });


    /* Make target visible */

    target.classList.add("active");


    /* Force browser to register initial state */

    void target.offsetWidth;


    if (direction === "next") {

        current.classList.add("exit-next");

        target.classList.add("enter-next");

    }

    else {

        current.classList.add("exit-prev");

        target.classList.add("enter-prev");

    }


    currentIndex = index;


    /* Cleanup */

    setTimeout(() => {

        slides.forEach((slide) => {

            slide.classList.remove(
                "exit-next",
                "exit-prev",
                "enter-next",
                "enter-prev"
            );

            if (slide !== target) {
                slide.classList.remove("active");
            }

        });

        target.classList.add("active");

        isAnimating = false;

    }, transitionDuration);

}


/* =========================
   NEXT
========================= */

function nextSlide() {

    if (
        currentIndex <
        slides.length - 1
    ) {

        showSlide(
            currentIndex + 1,
            "next"
        );

    }

}


/* =========================
   PREVIOUS
========================= */

function previousSlide() {

    if (
        currentIndex > 0
    ) {

        showSlide(
            currentIndex - 1,
            "prev"
        );

    }

}


/* =========================
   BUTTON NAVIGATION
========================= */

nextBtn.addEventListener(
    "click",
    nextSlide
);

prevBtn.addEventListener(
    "click",
    previousSlide
);


/* =========================
   KEYBOARD NAVIGATION
========================= */

document.addEventListener(
    "keydown",
    function (event) {

        /*
         * Jangan navigasi slide ketika
         * user sedang mengetik di input.
         */

        const activeElement =
            document.activeElement;

        const isTyping =
            activeElement &&
            (
                activeElement.tagName === "INPUT" ||
                activeElement.tagName === "TEXTAREA" ||
                activeElement.isContentEditable
            );

        if (isTyping) {
            return;
        }


        if (
            event.key === "ArrowRight" ||
            event.key === " "
        ) {

            event.preventDefault();

            nextSlide();

        }

        else if (
            event.key === "ArrowLeft"
        ) {

            event.preventDefault();

            previousSlide();

        }

        else if (
            event.key === "Home"
        ) {

            event.preventDefault();

            if (!isAnimating) {

                showSlide(
                    0,
                    "prev"
                );

            }

        }

        else if (
            event.key === "End"
        ) {

            event.preventDefault();

            if (!isAnimating) {

                showSlide(
                    slides.length - 1,
                    "next"
                );

            }

        }

    }
);


/* =========================
   TOUCH / SWIPE NAVIGATION
   FOR MOBILE
========================= */

let touchStartX = 0;
let touchEndX = 0;

let touchStartY = 0;
let touchEndY = 0;


document.addEventListener(
    "touchstart",
    function (event) {

        /*
         * Jangan mulai swipe jika
         * menyentuh tombol interaktif.
         */

        if (
            event.target.closest(
                "button, a"
            )
        ) {
            return;
        }


        touchStartX =
            event.changedTouches[0].screenX;

        touchStartY =
            event.changedTouches[0].screenY;

    },
    {
        passive: true
    }
);


document.addEventListener(
    "touchend",
    function (event) {

        if (
            event.target.closest(
                "button, a"
            )
        ) {
            return;
        }


        touchEndX =
            event.changedTouches[0].screenX;

        touchEndY =
            event.changedTouches[0].screenY;

        handleSwipe();

    },
    {
        passive: true
    }
);


function handleSwipe() {

    const swipeDistanceX =
        touchEndX - touchStartX;

    const swipeDistanceY =
        touchEndY - touchStartY;


    /*
     * Abaikan swipe vertikal.
     */

    if (
        Math.abs(swipeDistanceY) >
        Math.abs(swipeDistanceX)
    ) {
        return;
    }


    /*
     * Minimal swipe distance.
     */

    if (
        Math.abs(swipeDistanceX) < 60
    ) {
        return;
    }


    /* Swipe kiri = next */

    if (
        swipeDistanceX < 0
    ) {

        nextSlide();

    }

    /* Swipe kanan = previous */

    else {

        previousSlide();

    }

}


/* =========================
   INTERACTIVE FONT TESTER
   SLIDE 6
========================= */

const fontButtons =
    document.querySelectorAll(
        ".font-btn"
    );

const fontPreview =
    document.getElementById(
        "fontPreview"
    );

const fontDescription =
    document.getElementById(
        "fontDescription"
    );


const fontDescriptions = {

    modern:
        "Sans serif cocok untuk tampilan modern, sederhana, dan bersih.",

    formal:
        "Serif dapat memberikan kesan formal, klasik, dan terpercaya.",

    creative:
        "Script atau font dekoratif dapat digunakan untuk memberikan karakter yang lebih ekspresif."

};


fontButtons.forEach(
    (button) => {

        button.addEventListener(
            "click",
            function () {

                /* Reset semua button */

                fontButtons.forEach(
                    (btn) => {

                        btn.classList.remove(
                            "active"
                        );

                        btn.setAttribute(
                            "aria-pressed",
                            "false"
                        );

                    }
                );


                /* Aktifkan button */

                this.classList.add(
                    "active"
                );

                this.setAttribute(
                    "aria-pressed",
                    "true"
                );


                /* Ambil font */

                const selectedFont =
                    this.dataset.font;


                /* Reset preview */

                fontPreview.className =
                    "font-preview";


                /* Tambahkan style */

                fontPreview.classList.add(
                    selectedFont
                );


                /* Ubah deskripsi */

                fontDescription.textContent =
                    fontDescriptions[
                        selectedFont
                    ];

            }
        );

    }
);


/* =========================
   INTERACTIVE QUIZ
   SLIDE 12
========================= */

const quizOptions =
    document.querySelectorAll(
        ".quiz-option"
    );

const quizFeedback =
    document.getElementById(
        "quizFeedback"
    );


quizOptions.forEach(
    (option) => {

        option.addEventListener(
            "click",
            function () {

                /* Reset semua option */

                quizOptions.forEach(
                    (item) => {

                        item.classList.remove(
                            "correct"
                        );

                        item.classList.remove(
                            "wrong"
                        );

                    }
                );


                /* Cek jawaban */

                if (
                    this.dataset.answer ===
                    "correct"
                ) {

                    this.classList.add(
                        "correct"
                    );

                    quizFeedback.textContent =
                        "✓ Benar! Sans serif yang bersih dapat membantu memberikan tampilan profesional dan mudah dibaca.";

                    quizFeedback.style.color =
                        "#667A5B";

                }

                else {

                    this.classList.add(
                        "wrong"
                    );

                    quizFeedback.textContent =
                        "✕ Belum tepat. Coba pikirkan font mana yang paling mudah dibaca dan sesuai untuk informasi formal.";

                    quizFeedback.style.color =
                        "#A25F50";

                }

            }
        );

    }
);


/* =========================
   INITIALIZE
========================= */

updateSlideInfo(
    currentIndex
);

slides[currentIndex].classList.add(
    "active"
);