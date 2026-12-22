(function () {
    var script = document.currentScript;
    if (!script) return;

    var part = script.getAttribute("data-part");
    var src = script.getAttribute("src") || "";
    var base = script.getAttribute("data-base");
    if (base === null) {
        base = src.indexOf("../") === 0 ? "../" : "";
    }

    var navbarHtml = `
<header class="header-section">
    <div class="header-top-sec">
        <div class="container">
            <div class="header-top-wrapper">
                <div class="social-icon">
                    <span>We Are Social :</span>
                    <a href="#"><i class="fab fa-facebook-f"></i></a>
                    <a href="#"><svg viewBox="0 0 24 24" aria-hidden="true" style="width:14px;height:14px;fill:currentColor;vertical-align:-0.125em;"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a>
                    <a href="#"><i class="fab fa-instagram"></i></a>
                    <a href="#"><i class="fab fa-pinterest-p"></i></a>
                </div>
                <ul>
                    <li>
                        <i class="fa-solid fa-location-dot"></i> No 38 A, MG Road, Indiranagar, Bengaluru, Karnataka 560038
                    </li>
                    <li>
                        <i class="fa-solid fa-envelope"></i>
                        <a href="mailto:hello@emberandolive.in">hello@emberandolive.in</a>
                    </li>
                </ul>
            </div>
        </div>
    </div>
    <div id="header-sticky" class="header-1">
        <div class="container">
            <div class="mega-menu-wrapper">
                <div class="header-main">
                    <a href="${base}index.html" class="logo">
                        <img src="${base}assets/img/logo/logo.png" alt="Ember &amp; Olive">
                    </a>
                    <div class="mean__menu-wrapper">
                        <div class="main-menu">
                            <nav id="mobile-menu">
                                <ul>
                                    <li>
                                        <a href="${base}index.html">Home</a>
                                    </li>
                                    <li>
                                        <a href="${base}about.html">About Us</a>
                                    </li>
                                    <li>
                                        <a href="${base}menus/menu-2.html">Menu</a>
                                    </li>
                                    <li>
                                        <a href="${base}shop/shop.html">Shop</a>
                                    </li>
                                    <li>
                                        <a href="${base}blog/news.html">Blog</a>
                                    </li>
                                    <li>
                                        <a href="${base}reservation.html">Reservation</a>
                                    </li>
                                </ul>
                            </nav>
                        </div>
                    </div>
                    <div class="header-right">
                        <a href="${base}shop/shop.html" class="theme-btn">
                            Order Online
                        </a>
                        <a href="#" class="main-header__search search-toggler">
                            <i class="fa-regular fa-magnifying-glass"></i>
                        </a>
                        <div class="header__hamburger d-xl-none">
                            <div class="sidebar__toggle">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</header>`;

    var footerHtml = `
<footer class="footer-section fix bg-cover" style="background-image: url('${base}assets/img/footer-bg.jpg');">
    <div class="container">
        <div class="footer-content">
            <div class="shape-1">
                <img src="${base}assets/img/footer-shape-1.png" alt="">
            </div>
            <div class="shape-2">
                <img src="${base}assets/img/footer-shape-2.png" alt="">
            </div>
            <h2 class="title-2 wow fadeInUp" data-wow-delay=".3s">READY?</h2>
            <div class="footer-text-img wow fadeInUp" data-wow-delay=".5s">
                <img src="${base}assets/img/footer-text.png" alt="">
                <span class="footer-box">
                    <img src="${base}assets/img/circle-check.png" alt="">
                    Years Experiences
                </span>
                <span class="footer-box-2">
                    <img src="${base}assets/img/circle-check.png" alt="">
                    Awards With Partners
                </span>
            </div>
        </div>
        <div class="footer-bottom-sec wow fadeInUp" data-wow-delay=".5s">
            <a href="${base}index.html" class="footer-logo">
                <img src="${base}assets/img/logo/logo.png" alt="Ember &amp; Olive">
            </a>
            <ul>
                <li><a href="${base}index.html">Home</a></li>
                <li><a href="${base}about.html">About Us</a></li>
                <li><a href="${base}menus/menu-2.html">Menu</a></li>
                <li><a href="${base}shop/shop.html">Shop</a></li>
                <li><a href="${base}blog/news.html">Blog</a></li>
                <li><a href="${base}reservation.html">Reservation</a></li>
            </ul>
            <div class="social-icon">
                <a href="#"><i class="fab fa-facebook-f"></i></a>
                <a href="#"><svg viewBox="0 0 24 24" aria-hidden="true" style="width:14px;height:14px;fill:currentColor;vertical-align:-0.125em;"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a>
                <a href="#"><i class="fab fa-instagram"></i></a>
                <a href="#"><i class="fab fa-pinterest-p"></i></a>
            </div>
        </div>
        <div class="copyright-text wow fadeInUp" data-wow-delay=".7s">
            <p>
                Ember & Olive 2026 | All Rights Reserved.
            </p>
            <ul>
                <li>
                    <img src="${base}assets/img/dot.png" alt="">
                    <a href="${base}about.html">Terms &amp; Conditions</a>
                </li>
                <li>
                    <img src="${base}assets/img/dot.png" alt="">
                    <a href="${base}about.html">Privacy Policy</a>
                </li>
            </ul>
        </div>
    </div>
</footer>`;

    function highlightActiveNav(container) {
        var currentFile = window.location.pathname.split("/").pop() || "index.html";
        var links = container.querySelectorAll("#mobile-menu a[href]");
        for (var i = 0; i < links.length; i++) {
            var href = links[i].getAttribute("href");
            if (!href || href === "#" || href.indexOf("javascript:") === 0) continue;
            var linkFile = href.split("/").pop();
            if (linkFile === currentFile) {
                var li = links[i].closest("li");
                if (li) li.classList.add("active");
                var parentDropdown = li ? li.parentElement.closest("li.has-dropdown") : null;
                if (parentDropdown) parentDropdown.classList.add("active");
                break;
            }
        }
    }

    if (part === "navbar") {
        var navTarget = document.getElementById("site-navbar");
        if (navTarget) {
            navTarget.outerHTML = navbarHtml;
            var headerEl = document.querySelector("header.header-section");
            if (headerEl) highlightActiveNav(headerEl);
        }
    } else if (part === "footer") {
        var footerTarget = document.getElementById("site-footer");
        if (footerTarget) {
            footerTarget.outerHTML = footerHtml;
        }
        if (!document.querySelector('script[src*="assets/js/cart.js"]')) {
            var cartScript = document.createElement("script");
            cartScript.src = base + "assets/js/cart.js";
            document.body.appendChild(cartScript);
        }
    }
})();
