/* ==========================================================================
   PRODUCT-DETAIL.JS — Hiển thị thông tin chi tiết sản phẩm động theo ?id=...
   ========================================================================== */

(function (app) {
    document.addEventListener("DOMContentLoaded", function () {
        const params = new URLSearchParams(window.location.search);
        const productId = params.get("id");
        const product = app.getProductById(productId);
        if (!product) return;

        document.title = product.name + " | Manh Coder";

        let selectedStorage = product.storages && product.storages[0]
            ? product.storages[0]
            : { label: "Tiêu chuẩn", priceDelta: 0 };

        // Breadcrumb
        const breadcrumbCat = document.getElementById("breadcrumbCategory");
        const breadcrumbName = document.getElementById("breadcrumbName");
        if (breadcrumbCat) {
            breadcrumbCat.textContent = product.categoryLabel;
            breadcrumbCat.href = "../index.html?category=" + encodeURIComponent(product.category);
        }
        if (breadcrumbName) breadcrumbName.textContent = product.name;

        // Image & Basic Info
        const imgEl = document.getElementById("detailImage");
        const categoryEl = document.getElementById("detailCategory");
        const titleEl = document.getElementById("detailTitle");
        const ratingEl = document.getElementById("detailRating");
        const soldEl = document.getElementById("detailSold");
        const originEl = document.getElementById("detailOrigin");

        if (imgEl) {
            imgEl.src = "../" + product.image;
            imgEl.alt = product.name;
        }
        if (categoryEl) categoryEl.textContent = product.categoryLabel + " • " + product.brand;
        if (titleEl) titleEl.textContent = product.name;
        if (ratingEl) ratingEl.textContent = product.rating.toFixed(1) + " / 5";
        if (soldEl) soldEl.textContent = "Đã bán " + product.sold.toLocaleString("vi-VN");
        if (originEl) originEl.textContent = "Xuất xứ: " + product.origin;

        // Price Update
        const oldPriceEl = document.getElementById("detailOldPrice");
        const newPriceEl = document.getElementById("detailNewPrice");
        const discountEl = document.getElementById("detailDiscount");

        function updatePrices() {
            const oldPrice = product.oldPrice + (selectedStorage.priceDelta || 0);
            const newPrice = product.newPrice + (selectedStorage.priceDelta || 0);
            const discount = app.getDiscountPercent(oldPrice, newPrice);

            if (oldPriceEl) oldPriceEl.textContent = app.formatVND(oldPrice);
            if (newPriceEl) newPriceEl.textContent = app.formatVND(newPrice);
            if (discountEl) {
                discountEl.textContent = discount > 0 ? "Giảm " + discount + "%" : "";
                discountEl.style.display = discount > 0 ? "inline-block" : "none";
            }
        }

        // Storage Selector
        const storageWrap = document.getElementById("storageOptions");
        if (storageWrap && product.storages) {
            storageWrap.innerHTML = product.storages.map(function (opt, idx) {
                return (
                    '<button type="button" class="detail-option__btn' + (idx === 0 ? ' is-active' : '') + '" ' +
                        'data-index="' + idx + '">' + opt.label + '</button>'
                );
            }).join("");

            storageWrap.addEventListener("click", function (event) {
                const btn = event.target.closest("button[data-index]");
                if (!btn) return;
                const idx = Number(btn.dataset.index);
                selectedStorage = product.storages[idx];
                storageWrap.querySelectorAll(".detail-option__btn").forEach(function (b, i) {
                    b.classList.toggle("is-active", i === idx);
                });
                updatePrices();
            });
        }

        updatePrices();

        // Technical Specifications Table
        const specsBody = document.getElementById("specsTableBody");
        if (specsBody && product.specs) {
            specsBody.innerHTML = Object.entries(product.specs).map(function (entry) {
                return '<tr><th scope="row">' + entry[0] + '</th><td>' + entry[1] + '</td></tr>';
            }).join("");
        }

        // Native <dialog> Order Confirmation
        const buyNowBtn = document.getElementById("buyNowBtn");
        const orderDialog = document.getElementById("orderDialog");
        const orderSummary = document.getElementById("orderSummary");
        const closeDialogBtns = document.querySelectorAll("[data-close-dialog]");

        if (buyNowBtn && orderDialog) {
            buyNowBtn.addEventListener("click", function () {
                const finalPrice = product.newPrice + (selectedStorage.priceDelta || 0);
                if (orderSummary) {
                    orderSummary.textContent =
                        product.name + " (" + selectedStorage.label + ") — " + app.formatVND(finalPrice);
                }
                if (typeof orderDialog.showModal === "function") {
                    orderDialog.showModal();
                } else {
                    alert("Đặt hàng thành công: " + product.name);
                }
            });

            closeDialogBtns.forEach(function (btn) {
                btn.addEventListener("click", function () {
                    orderDialog.close();
                });
            });

            // Light dismiss khi bấm ra ngoài khung dialog
            orderDialog.addEventListener("click", function (event) {
                const rect = orderDialog.getBoundingClientRect();
                const inDialog =
                    event.clientX >= rect.left &&
                    event.clientX <= rect.right &&
                    event.clientY >= rect.top &&
                    event.clientY <= rect.bottom;
                if (!inDialog) {
                    orderDialog.close();
                }
            });
        }
    });
})(window.ManhCoder);
