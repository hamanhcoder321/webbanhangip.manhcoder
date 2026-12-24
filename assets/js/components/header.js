/* ==========================================================================
   HEADER.JS — Thanh tìm kiếm, lịch sử tìm kiếm & trạng thái đăng nhập
   ========================================================================== */

window.ManhCoder = window.ManhCoder || {};

(function (app) {
    const HISTORY_KEY = "manhcoder_search_history";
    const USER_KEY = "manhcoder_current_user";
    const DEFAULT_HISTORY = ["iPhone 11", "iPhone 13", "iPhone 14+"];

    function getHistory() {
        try {
            const raw = localStorage.getItem(HISTORY_KEY);
            if (!raw) return DEFAULT_HISTORY.slice();
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) && parsed.length ? parsed : DEFAULT_HISTORY.slice();
        } catch (err) {
            return DEFAULT_HISTORY.slice();
        }
    }

    function saveHistory(query) {
        const cleaned = query.trim();
        if (!cleaned) return;
        const list = getHistory().filter(function (item) {
            return item.toLowerCase() !== cleaned.toLowerCase();
        });
        list.unshift(cleaned);
        try {
            localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, 6)));
        } catch (err) {
            // Bỏ qua nếu trình duyệt chặn storage
        }
    }

    function renderAuthNav() {
        const authContainer = document.getElementById("headerAuth");
        if (!authContainer) return;

        const basePrefix = authContainer.dataset.base || ".";
        let currentUser = null;
        try {
            const raw = localStorage.getItem(USER_KEY);
            if (raw) currentUser = JSON.parse(raw);
        } catch (err) {
            currentUser = null;
        }

        if (currentUser && currentUser.username) {
            authContainer.innerHTML =
                '<span class="header__user-badge">' +
                    '<i class="fa-solid fa-user-circle" aria-hidden="true"></i>' +
                    '<span>' + escapeHtml(currentUser.username) + '</span>' +
                '</span>' +
                '<button type="button" class="header__logout-btn" id="logoutBtn">Đăng xuất</button>';

            const logoutBtn = document.getElementById("logoutBtn");
            if (logoutBtn) {
                logoutBtn.addEventListener("click", function () {
                    try {
                        localStorage.removeItem(USER_KEY);
                    } catch (err) {
                        // noop
                    }
                    window.location.reload();
                });
            }
        } else {
            authContainer.innerHTML =
                '<a href="' + basePrefix + '/pages/register.html" class="header__auth-link">Đăng ký</a>' +
                '<span class="header__auth-divider" aria-hidden="true"></span>' +
                '<a href="' + basePrefix + '/pages/login.html" class="header__auth-link header__auth-link--outline">Đăng nhập</a>';
        }
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function initSearchBar() {
        const form = document.getElementById("headerSearchForm");
        const input = document.getElementById("headerSearchInput");
        const historyList = document.getElementById("searchHistoryList");
        if (!form || !input || !historyList) return;

        const isHomePage = form.dataset.page === "home";
        const homeHref = form.dataset.home || "index.html";

        function renderHistory() {
            const items = getHistory();
            historyList.innerHTML = items.map(function (term) {
                return (
                    '<li class="header__search-history-item">' +
                        '<button type="button" data-search-term="' + escapeHtml(term) + '">' +
                            '<i class="fa-solid fa-clock-rotate-left" aria-hidden="true"></i>' +
                            '<span>' + escapeHtml(term) + '</span>' +
                        '</button>' +
                    '</li>'
                );
            }).join("");
        }

        function triggerSearch(term) {
            const q = term.trim();
            if (q) saveHistory(q);
            renderHistory();

            if (isHomePage && typeof app.applySearch === "function") {
                input.value = q;
                input.blur();
                app.applySearch(q);
            } else {
                const target = q ? homeHref + "?q=" + encodeURIComponent(q) : homeHref;
                window.location.href = target;
            }
        }

        renderHistory();

        form.addEventListener("submit", function (event) {
            event.preventDefault();
            triggerSearch(input.value);
        });

        // Sử dụng mousedown để bắt sự kiện trước khi blur ẩn dropdown
        historyList.addEventListener("mousedown", function (event) {
            const btn = event.target.closest("button[data-search-term]");
            if (!btn) return;
            event.preventDefault();
            triggerSearch(btn.dataset.searchTerm || "");
        });
    }

    document.addEventListener("DOMContentLoaded", function () {
        renderAuthNav();
        initSearchBar();
    });
})(window.ManhCoder);
