/* ==========================================================================
   AUTH.JS — Xử lý Đăng nhập & Đăng ký với Validation hiện đại & ARIA sync
   ========================================================================== */

(function () {
    const USERS_KEY = "manhcoder_users";
    const CURRENT_USER_KEY = "manhcoder_current_user";

    /* -------------------- ARIA & :user-invalid Sync -------------------- */
    function initFormValidation(form) {
        if (!form) return;

        const supportsUserInvalid = CSS.supports && CSS.supports("selector(:user-invalid)");
        const dirtyState = new WeakMap();

        const announcer = document.createElement("div");
        announcer.setAttribute("aria-live", "polite");
        announcer.classList.add("visually-hidden");
        document.body.append(announcer);

        function linkError(el, shown) {
            const errorId = el.dataset.error;
            if (!errorId) return;
            const ids = (el.getAttribute("aria-describedby") || "")
                .split(/\s+/)
                .filter(function (id) { return id && id !== errorId; });
            if (shown) ids.push(errorId);
            if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
            else el.removeAttribute("aria-describedby");
        }

        function syncField(el, announce) {
            if (!el.matches || !el.matches("input, select, textarea")) return;
            let invalid = false;

            if (supportsUserInvalid) {
                invalid = el.matches(":user-invalid");
            } else {
                const st = dirtyState.get(el);
                if (st && st.hasBlurred && st.hasInteracted) {
                    invalid = !el.validity.valid;
                    el.classList.toggle("user-invalid-fallback", invalid);
                    el.classList.toggle("user-valid-fallback", !invalid);
                }
            }

            el.setAttribute("aria-invalid", invalid ? "true" : "false");
            linkError(el, invalid);

            if (invalid && announce && el.dataset.error) {
                const errEl = document.getElementById(el.dataset.error);
                if (errEl) {
                    announcer.textContent = "";
                    setTimeout(function () {
                        announcer.textContent = errEl.textContent.trim();
                    }, 300);
                }
            }
        }

        form.querySelectorAll("input, select, textarea").forEach(function (el) {
            el.setAttribute("aria-invalid", "false");
        });

        form.addEventListener("input", function (event) {
            const el = event.target;
            const st = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
            st.hasInteracted = true;
            dirtyState.set(el, st);
            syncField(el, false);
        });

        form.addEventListener("blur", function (event) {
            const el = event.target;
            const st = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
            st.hasBlurred = true;
            dirtyState.set(el, st);
            syncField(el, true);
        }, true);

        form.addEventListener("invalid", function (event) {
            const el = event.target;
            dirtyState.set(el, { hasInteracted: true, hasBlurred: true });
            syncField(el, false);
        }, true);
    }

    /* -------------------- Show / Hide Password Toggle -------------------- */
    function initPasswordToggles() {
        document.querySelectorAll(".password-toggle").forEach(function (btn) {
            btn.addEventListener("click", function () {
                const targetId = btn.dataset.target;
                const input = document.getElementById(targetId);
                if (!input) return;

                const isPassword = input.type === "password";
                input.type = isPassword ? "text" : "password";
                btn.setAttribute("aria-label", isPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu");
                btn.setAttribute("aria-pressed", String(isPassword));

                const icon = btn.querySelector("i");
                if (icon) {
                    icon.className = isPassword ? "fa-regular fa-eye-slash" : "fa-regular fa-eye";
                }
            });
        });
    }

    /* -------------------- Status Message -------------------- */
    function showMessage(text, isSuccess) {
        const box = document.getElementById("authMessage");
        if (!box) return;
        box.textContent = text;
        box.className = "auth-message is-visible " + (isSuccess ? "auth-message--success" : "auth-message--error");
    }

    function getUsers() {
        try {
            const raw = localStorage.getItem(USERS_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch (err) {
            return [];
        }
    }

    /* -------------------- Login & Register Handlers -------------------- */
    document.addEventListener("DOMContentLoaded", function () {
        initPasswordToggles();

        const loginForm = document.getElementById("loginForm");
        const registerForm = document.getElementById("registerForm");

        if (loginForm) {
            initFormValidation(loginForm);
            loginForm.addEventListener("submit", function (event) {
                event.preventDefault();
                if (!loginForm.reportValidity()) return;

                const username = document.getElementById("username").value.trim();
                const password = document.getElementById("password").value;

                if (!username || !password) {
                    showMessage("Vui lòng điền đầy đủ thông tin!", false);
                    return;
                }

                try {
                    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify({ username: username }));
                } catch (err) {
                    // noop
                }

                showMessage("Đăng nhập thành công! Đang chuyển về Trang Chủ...", true);
                setTimeout(function () {
                    window.location.href = "../index.html";
                }, 1000);
            });
        }

        if (registerForm) {
            initFormValidation(registerForm);
            registerForm.addEventListener("submit", function (event) {
                event.preventDefault();
                if (!registerForm.reportValidity()) return;

                const username = document.getElementById("username").value.trim();
                const email = document.getElementById("email").value.trim();
                const password = document.getElementById("password").value;

                if (!username || !email || !password) {
                    showMessage("Vui lòng điền đầy đủ thông tin!", false);
                    return;
                }

                try {
                    const users = getUsers();
                    users.push({ username: username, email: email });
                    localStorage.setItem(USERS_KEY, JSON.stringify(users));
                } catch (err) {
                    // noop
                }

                showMessage("Đăng ký thành công! Đang chuyển tới trang Đăng Nhập...", true);
                setTimeout(function () {
                    window.location.href = "./login.html";
                }, 1000);
            });
        }
    });
})();
