"use strict";

(function() {

    window.addEventListener("load", init);

    function init() {

        document.addEventListener("click", function(e) {

            if (e.target.classList.contains("plus")) {
                let box = e.target.closest(".qty-box");
                let jumlahBox = box.querySelector(".jumlah");
                jumlahBox.textContent = parseInt(jumlahBox.textContent) + 1;
                hitungTotal();
            }

            if (e.target.classList.contains("minus")) {
                let box = e.target.closest(".qty-box");
                let jumlahBox = box.querySelector(".jumlah");
                let val = parseInt(jumlahBox.textContent);
                if (val > 1) jumlahBox.textContent = val - 1;
                hitungTotal();
            }

            if (e.target.classList.contains("item-delete")) {
                const itemRow = e.target.closest(".cart-item");
                if (itemRow) {
                    itemRow.remove();
                    hitungTotal();
                }
            }
        });


        const btnHapusDipilih = document.getElementById("btnHapusDipilih");
        btnHapusDipilih.addEventListener("click", function() {

            const checked = document.querySelectorAll(".item-check:checked");
            checked.forEach(cb => {
                const itemRow = cb.closest(".cart-item");
                if (itemRow) itemRow.remove();
            });

            const btnPilihSemua = document.getElementById("btnPilihSemua");
            if (btnPilihSemua) btnPilihSemua.checked = false;

            document.querySelectorAll(".item-check")
                .forEach(cb => cb.checked = false);

            hitungTotal();
        });


        const btnPilihSemua = document.getElementById("btnPilihSemua");

        btnPilihSemua.addEventListener("change", function() {
            document.querySelectorAll(".item-check")
                .forEach(cb => cb.checked = btnPilihSemua.checked);
        });

        hitungTotal();
    }

    function formatRupiah(angka) {
        return "Rp " + angka.toLocaleString("id-ID");
    }

    function hitungTotal() {
        let subtotal = 0;
        let totalPromo = 0;

        document.querySelectorAll(".qty-box").forEach(item => {
            let price = parseInt(item.dataset.price);
            let promo = parseInt(item.dataset.promo);
            let qty = parseInt(item.querySelector(".jumlah").textContent);

            subtotal += price * qty;
            totalPromo += promo * qty;
        });

        document.getElementById("subtotal").textContent = formatRupiah(subtotal);
        document.getElementById("promo").textContent = "- " + formatRupiah(totalPromo);
        document.getElementById("total").textContent = formatRupiah(subtotal - totalPromo);
    }

})();