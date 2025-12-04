"use strict";
(function() {
    window.addEventListener("load", init);

    function init() {
        const categoryImages = document.querySelectorAll(".category-img");

        categoryImages.forEach((img) => {
            const imageList = JSON.parse(img.getAttribute("data-images"));
            const originalSrc = img.src;

            img.addEventListener("mouseenter", () => {
                if (imageList.length > 1) {
                    img.src = imageList[1]; // gambar kedua
                }
            });

            img.addEventListener("mouseleave", () => {
                img.src = originalSrc; // kembali ke gambar awal
            });
        });
    }
})();