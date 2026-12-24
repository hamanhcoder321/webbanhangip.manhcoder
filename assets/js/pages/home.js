/* ==========================================================================
   HOME.JS — Slideshow, Danh mục, Lọc/Sắp xếp, Tìm kiếm & Phân trang động
   ========================================================================== */

(function (app) {
    const PAGE_SIZE = 8;

    const state = {
        category: "all",
        sort: "newest", // popular | newest | bestselling | price-asc | price-desc
        search: "",
        page: 1
    };

    /* -------------------- Slideshow -------------------- */
    function initSlideshow() {
        const track = document.getElementById("sliderTrack");
        const dotsWrap = document.getElementById("sliderDots");
        const prevBtn = document.getElementById("sliderPrev");
        const nextBtn = document.getElementById("sliderNext");
        const container = document.getElementById("heroSlider");
        if (!track || !dotsWrap || !app.BANNERS) return;

        let currentIndex = 0;
        let timer = null;
        const total = app.BANNERS.length;

        track.innerHTML = app.BANNERS.map(function (banner, idx) {
            return (
                '<div class="hero-slider__slide">' +
                    '<img src="' + banner.src + '" alt="' + banner.alt + '"' + (idx > 0 ? ' loading="lazy"' : '') + '>' +
                '</div>'
            );
        }).join("");

        dotsWrap.innerHTML = app.BANNERS.map(function (_, idx) {
            return (
                '<button type="button" class="hero-slider__dot' + (idx === 0 ? ' is-active' : '') + '" ' +
                    'aria-label="Chuyển tới ảnh ' + (idx + 1) + '" data-slide="' + idx + '"></button>'
            );
        }).join("");

        function goTo(index) {
            currentIndex = (index + total) % total;
            track.style.transform = "translateX(-" + (currentIndex * 100) + "%)";
            const dots = dotsWrap.querySelectorAll(".hero-slider__dot");
            dots.forEach(function (dot, i) {
                dot.classList.toggle("is-active", i === currentIndex);
                dot.setAttribute("aria-current", i === currentIndex ? "true" : "false");
            });
        }

        function startAuto() {
            stopAuto();
            timer = setInterval(function () {
                goTo(currentIndex + 1);
            }, 3500);
        }

        function stopAuto() {
            if (timer) {
                clearInterval(timer);
                timer = null;
            }
        }

        if (prevBtn) {
            prevBtn.addEventListener("click", function () {
                goTo(currentIndex - 1);
                startAuto();
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener("click", function () {
                goTo(currentIndex + 1);
                startAuto();
            });
        }

        dotsWrap.addEventListener("click", function (event) {
            const dot = event.target.closest("button[data-slide]");
            if (!dot) return;
            goTo(Number(dot.dataset.slide));
            startAuto();
        });

        if (container) {
            container.addEventListener("mouseenter", stopAuto);
            container.addEventListener("mouseleave", startAuto);
        }

        goTo(0);
        startAuto();
    }

    /* -------------------- Filter & Sort -------------------- */
    function getFilteredProducts() {
        const q = state.search.trim().toLowerCase();

        let list = app.PRODUCTS.filter(function (product) {
            const matchCategory = state.category === "all" || product.category === state.category;
            if (!matchCategory) return false;
            if (!q) return true;
            return (
                product.name.toLowerCase().includes(q) ||
                product.categoryLabel.toLowerCase().includes(q) ||
                product.brand.toLowerCase().includes(q)
            );
        });

        list = list.slice();
        switch (state.sort) {
            case "popular":
                list.sort(function (a, b) { return b.rating - a.rating || b.sold - a.sold; });
                break;
            case "newest":
                list.sort(function (a, b) { return Number(b.isNewest) - Number(a.isNewest); });
                break;
            case "bestselling":
                list.sort(function (a, b) { return b.sold - a.sold; });
                break;
            case "price-asc":
                list.sort(function (a, b) { return a.newPrice - b.newPrice; });
                break;
            case "price-desc":
                list.sort(function (a, b) { return b.newPrice - a.newPrice; });
                break;
            default:
                break;
        }
        return list;
    }

    /* -------------------- Render Categories -------------------- */
    function renderCategories() {
        const listEl = document.getElementById("categoryList");
        if (!listEl) return;

        listEl.innerHTML = app.CATEGORIES.map(function (cat) {
            const count = cat.id === "all"
                ? app.PRODUCTS.length
                : app.PRODUCTS.filter(function (p) { return p.category === cat.id; }).length;
            const activeClass = state.category === cat.id ? " is-active" : "";
            return (
                '<li>' +
                    '<button type="button" class="category-list__btn' + activeClass + '" data-category="' + cat.id + '">' +
                        '<span>' + cat.name + '</span>' +
                        '<span class="category-list__count">' + count + '</span>' +
                    '</button>' +
                '</li>'
            );
        }).join("");
    }

    /* -------------------- Render Products & Pagination -------------------- */
    function renderStars(rating) {
        const full = Math.round(rating);
        let html = "";
        for (let i = 1; i <= 5; i++) {
            html += '<i class="' + (i <= full ? 'fa-solid' : 'fa-regular') + ' fa-star" aria-hidden="true"></i>';
        }
        return html;
    }

    function renderCatalog() {
        const grid = document.getElementById("productGrid");
        const pagination = document.getElementById("pagination");
        const pageMeta = document.getElementById("filterPageMeta");
        const searchStatus = document.getElementById("searchStatus");
        const searchStatusText = document.getElementById("searchStatusText");
        if (!grid || !pagination) return;

        const filtered = getFilteredProducts();
        const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
        if (state.page > totalPages) state.page = totalPages;

        // Cập nhật banner kết quả tìm kiếm
        if (searchStatus && searchStatusText) {
            if (state.search.trim()) {
                searchStatus.classList.add("is-visible");
                searchStatusText.textContent =
                    'Tìm thấy ' + filtered.length + ' sản phẩm cho từ khóa "' + state.search.trim() + '"';
            } else {
                searchStatus.classList.remove("is-visible");
            }
        }

        // Cập nhật chỉ số trang trên thanh filter
        if (pageMeta) {
            pageMeta.innerHTML =
                '<span class="home-filter__page-current">' + state.page + '</span>/' + totalPages;
        }

        const start = (state.page - 1) * PAGE_SIZE;
        const pageItems = filtered.slice(start, start + PAGE_SIZE);

        if (!pageItems.length) {
            grid.innerHTML =
                '<div class="product-empty">' +
                    '<i class="fa-solid fa-box-open" aria-hidden="true"></i>' +
                    '<p>Không tìm thấy sản phẩm nào phù hợp với tiêu chí của bạn.</p>' +
                    '<button type="button" class="btn btn--primary" id="resetFilterBtn">Xem tất cả sản phẩm</button>' +
                '</div>';
            pagination.innerHTML = "";
            const resetBtn = document.getElementById("resetFilterBtn");
            if (resetBtn) {
                resetBtn.addEventListener("click", function () {
                    state.category = "all";
                    state.search = "";
                    state.page = 1;
                    const input = document.getElementById("headerSearchInput");
                    if (input) input.value = "";
                    renderCategories();
                    renderCatalog();
                });
            }
            return;
        }

        grid.innerHTML = pageItems.map(function (product) {
            const discount = app.getDiscountPercent(product.oldPrice, product.newPrice);
            return (
                '<article class="product-card">' +
                    '<a href="pages/product-detail.html?id=' + encodeURIComponent(product.id) + '" class="product-card__media">' +
                        '<img src="' + product.image + '" alt="' + product.name + '" class="product-card__img" loading="lazy">' +
                        (product.tag ? '<span class="product-card__tag">' + product.tag + '</span>' : '') +
                        (discount > 0 ? '<span class="product-card__badge">-' + discount + '%</span>' : '') +
                    '</a>' +
                    '<div class="product-card__body">' +
                        '<a href="pages/product-detail.html?id=' + encodeURIComponent(product.id) + '">' +
                            '<h3 class="product-card__name">' + product.name + '</h3>' +
                        '</a>' +
                        '<div class="product-card__prices">' +
                            '<span class="product-card__price-old">' + app.formatVND(product.oldPrice) + '</span>' +
                            '<span class="product-card__price-new">' + app.formatVND(product.newPrice) + '</span>' +
                        '</div>' +
                        '<div class="product-card__rating">' +
                            '<span class="product-card__stars" aria-label="Đánh giá ' + product.rating + ' trên 5 sao">' +
                                renderStars(product.rating) +
                            '</span>' +
                            '<span>Đã bán ' + product.sold.toLocaleString("vi-VN") + '</span>' +
                        '</div>' +
                        '<div class="product-card__origin">' +
                            '<span>' + product.brand + '</span>' +
                            '<span>' + product.origin + '</span>' +
                        '</div>' +
                    '</div>' +
                '</article>'
            );
        }).join("");

        renderPagination(totalPages);
    }

    function renderPagination(totalPages) {
        const pagination = document.getElementById("pagination");
        if (!pagination) return;

        let html =
            '<li>' +
                '<button type="button" class="pagination__btn" data-page="' + (state.page - 1) + '"' +
                    (state.page <= 1 ? ' disabled' : '') + ' aria-label="Trang trước">' +
                    '<i class="fa-solid fa-angle-left" aria-hidden="true"></i>' +
                '</button>' +
            '</li>';

        for (let i = 1; i <= totalPages; i++) {
            html +=
                '<li>' +
                    '<button type="button" class="pagination__btn' + (i === state.page ? ' is-active' : '') + '" ' +
                        'data-page="' + i + '" aria-current="' + (i === state.page ? 'page' : 'false') + '">' +
                        i +
                    '</button>' +
                '</li>';
        }

        html +=
            '<li>' +
                '<button type="button" class="pagination__btn" data-page="' + (state.page + 1) + '"' +
                    (state.page >= totalPages ? ' disabled' : '') + ' aria-label="Trang sau">' +
                    '<i class="fa-solid fa-angle-right" aria-hidden="true"></i>' +
                '</button>' +
            '</li>';

        pagination.innerHTML = html;
    }

    /* -------------------- Event Bindings -------------------- */
    function bindEvents() {
        // Danh mục
        const categoryList = document.getElementById("categoryList");
        if (categoryList) {
            categoryList.addEventListener("click", function (event) {
                const btn = event.target.closest("button[data-category]");
                if (!btn) return;
                state.category = btn.dataset.category;
                state.page = 1;
                renderCategories();
                renderCatalog();
            });
        }

        // Nút sắp xếp (Phổ biến, Mới nhất, Bán chạy)
        const filterBtns = document.querySelectorAll(".home-filter__btn[data-sort]");
        const priceLabel = document.getElementById("priceSortLabel");
        const priceOptions = document.querySelectorAll(".select-input__option[data-sort]");

        function syncFilterUI() {
            filterBtns.forEach(function (btn) {
                btn.classList.toggle("btn--primary", btn.dataset.sort === state.sort);
            });
            priceOptions.forEach(function (opt) {
                opt.classList.toggle("is-active", opt.dataset.sort === state.sort);
            });
            if (priceLabel) {
                if (state.sort === "price-asc") priceLabel.textContent = "Giá: Thấp đến cao";
                else if (state.sort === "price-desc") priceLabel.textContent = "Giá: Cao đến thấp";
                else priceLabel.textContent = "Giá";
            }
        }

        filterBtns.forEach(function (btn) {
            btn.addEventListener("click", function () {
                state.sort = btn.dataset.sort;
                state.page = 1;
                syncFilterUI();
                renderCatalog();
            });
        });

        priceOptions.forEach(function (opt) {
            opt.addEventListener("click", function () {
                state.sort = opt.dataset.sort;
                state.page = 1;
                syncFilterUI();
                renderCatalog();
            });
        });

        // Phân trang
        const pagination = document.getElementById("pagination");
        if (pagination) {
            pagination.addEventListener("click", function (event) {
                const btn = event.target.closest("button[data-page]");
                if (!btn || btn.disabled) return;
                state.page = Number(btn.dataset.page);
                renderCatalog();
                const catalog = document.getElementById("catalogSection");
                if (catalog) catalog.scrollIntoView({ behavior: "smooth", block: "start" });
            });
        }

        // Xóa từ khóa tìm kiếm
        const clearSearchBtn = document.getElementById("clearSearchBtn");
        if (clearSearchBtn) {
            clearSearchBtn.addEventListener("click", function () {
                state.search = "";
                state.page = 1;
                const input = document.getElementById("headerSearchInput");
                if (input) input.value = "";
                renderCatalog();
            });
        }
    }

    // Cho phép header.js gọi tìm kiếm trực tiếp trên trang chủ
    app.applySearch = function (query) {
        state.search = query || "";
        state.page = 1;
        renderCatalog();
    };

    document.addEventListener("DOMContentLoaded", function () {
        // Đọc tham số URL ?q=... hoặc ?category=...
        const params = new URLSearchParams(window.location.search);
        const qParam = params.get("q");
        const catParam = params.get("category");

        if (qParam) {
            state.search = qParam;
            const input = document.getElementById("headerSearchInput");
            if (input) input.value = qParam;
        }
        if (catParam && app.CATEGORIES.some(function (c) { return c.id === catParam; })) {
            state.category = catParam;
        }

        initSlideshow();
        renderCategories();
        bindEvents();
        renderCatalog();
    });
})(window.ManhCoder);
