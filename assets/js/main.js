(function($) {
    "use strict";

    const $documentOn = $(document);
    const $windowOn = $(window);

    $documentOn.ready(function() {

        /* ================================
       Mobile Menu Js Start
    ================================ */

        $('#mobile-menu').meanmenu({
            meanMenuContainer: '.mobile-menu',
            meanScreenWidth: "1199",
            meanExpand: ['<i class="far fa-plus"></i>'],
        });

        $('#mobile-menus').meanmenu({
            meanMenuContainer: '.mobile-menus',
            meanScreenWidth: "19920",
            meanExpand: ['<i class="far fa-plus"></i>'],
        });

        $documentOn.on("click", ".mean-expand", function() {
            let icon = $(this).find("i");

            if (icon.hasClass("fa-plus")) {
                icon.removeClass("fa-plus").addClass("fa-minus");
            } else {
                icon.removeClass("fa-minus").addClass("fa-plus");
            }
        });

        /* ================================
            Sidebar Toggle & Sticky Item Logic
            ================================ */

        // Open offcanvas
        $(".sidebar__toggle").on("click", function() {
            $(".offcanvas__info").addClass("info-open");
            $(".offcanvas__overlay").addClass("overlay-open");

            // Hide sticky item
            $(".sidebar-sticky-item").fadeOut().removeClass("active");
        });

        // Close offcanvas
        $(".offcanvas__close, .offcanvas__overlay").on("click", function() {
            $(".offcanvas__info").removeClass("info-open");
            $(".offcanvas__overlay").removeClass("overlay-open");

            // Show sticky item
            $(".sidebar-sticky-item").fadeIn().addClass("active");
        });

        /* ================================
        Body Overlay Js Start
        ================================ */

        $(".body-overlay").on("click", function() {
            $(".offcanvas__area").removeClass("offcanvas-opened");
            $(".df-search-area").removeClass("opened");
            $(".body-overlay").removeClass("opened");

            // Show sticky item when overlay clicked
            $(".sidebar-sticky-item").fadeIn().addClass("active");
        });

        /* ================================
        Offcanvas Link Click (Optional)
        ================================ */

        $(".offcanvas a").on("click", function() {
            $(".sidebar-sticky-item").fadeIn().addClass("active");
        });


        /* ================================
       Sticky Header Js Start
    ================================ */

        $windowOn.on("scroll", function() {
            if ($(this).scrollTop() > 250) {
                $("#header-sticky").addClass("sticky");
            } else {
                $("#header-sticky").removeClass("sticky");
            }
        });

        /* ================================
       Video & Image Popup Js Start
    ================================ */

        $(".img-popup").magnificPopup({
            type: "image",
            gallery: {
                enabled: true,
            },
        });

        $(".video-popup").magnificPopup({
            type: "iframe",
            callbacks: {},
        });

        /* ================================
       Counterup Js Start
    ================================ */

        $(".count").counterUp({
            delay: 15,
            time: 4000,
        });

        /* ================================
       Wow Animation Js Start
    ================================ */

        new WOW().init();

        /* ================================
       Nice Select Js Start
    ================================ */

        if ($('.single-select').length) {
            $('.single-select').niceSelect();
        }

        /* ================================
       Parallaxie Js Start
    ================================ */

        if ($('.parallaxie').length && $(window).width() > 991) {
            if ($(window).width() > 768) {
                $('.parallaxie').parallaxie({
                    speed: 0.55,
                    offset: 0,
                });
            }
        }

        /* ================================
      Pizza Slider Js Start
    ================================ */

        if ($('.pizza-slider').length > 0) {
            const pizzaSlider = new Swiper(".pizza-slider", {
                spaceBetween: 30,
                speed: 1300,
                loop: true,
                autoplay: {
                    delay: 2000,
                    disableOnInteraction: false,
                },
                navigation: {
                    nextEl: ".array-next",
                    prevEl: ".array-prev",
                },

            });
        }

        /* ================================
          Testimonial Slider Js Start
        ================================ */

        if ($('.testi-slider').length > 0) {
            const testiSlider = new Swiper(".testi-slider", {
                spaceBetween: 30,
                speed: 1300,
                loop: true,
                autoplay: {
                    delay: 2000,
                    disableOnInteraction: false,
                },
                navigation: {
                    nextEl: ".array-next",
                    prevEl: ".array-prev",
                },

            });
        }

        if ($('.testimonial-slider-2').length > 0) {
            const testimonialSlider2 = new Swiper(".testimonial-slider-2", {
                spaceBetween: 30,
                speed: 1300,
                loop: true,
                autoplay: {
                    delay: 2000,
                    disableOnInteraction: false,
                },
                breakpoints: {
                    1199: {
                        slidesPerView: 3,
                    },
                    991: {
                        slidesPerView: 2,
                    },
                    767: {
                        slidesPerView: 1.6,
                    },
                    575: {
                        slidesPerView: 1.4,
                    },
                    0: {
                        slidesPerView: 1,
                    },
                },
            });
        }

        const awardMainItems = document.querySelectorAll(".award-main-items");

        awardMainItems.forEach((item) => {
            item.addEventListener("mouseenter", function() {
                awardMainItems.forEach((el) => {
                    el.classList.remove("active");
                });

                this.classList.add("active");
            });
        });

        /* ================================
           Team Slider Js Start
         ================================ */
        if ($('.team-slider-2').length > 0) {
            const teamSlider2 = new Swiper(".team-slider-2", {
                spaceBetween: 30,
                speed: 1300,
                loop: true,
                navigation: {
                    nextEl: ".array-next",
                    prevEl: ".array-prev",
                },

                autoplay: {
                    delay: 2000,
                    disableOnInteraction: false,
                },

            });
        }


        /* ================================
          Custom Accordion Js Start
        ================================ */

        if ($('.accordion-box').length) {

            $('.accordion-box').on('click', '.acc-btn', function() {

                var outerBox = $(this).closest('.accordion-box');
                var target = $(this).closest('.accordion');

                if (target.hasClass('active-block')) {

                    target.removeClass('active-block');
                    $(this).removeClass('active');
                    target.find('.acc-content').slideUp(300);

                } else {

                    outerBox.find('.accordion').removeClass('active-block');
                    outerBox.find('.acc-btn').removeClass('active');
                    outerBox.find('.acc-content').slideUp(300);

                    target.addClass('active-block');
                    $(this).addClass('active');
                    target.find('.acc-content').slideDown(300);

                }

            });

        }

        /* ================================
            Quantity Increment/Decrement Js Start
        ================================ */
        const quantityButtons = document.querySelectorAll(".quantityIncrement, .quantityDecrement");
        if (quantityButtons.length) {
            quantityButtons.forEach((button) => {
                button.addEventListener("click", function() {
                    const input = button.parentElement.querySelector("input");
                    let value = parseInt(input.value, 10) || 0;

                    if (button.classList.contains("quantityIncrement")) {
                        input.value = value + 1;
                    } else if (button.classList.contains("quantityDecrement") && value > 1) {
                        input.value = value - 1;
                    }
                });
            });
        }


        /* ================================
       Payment Method Update Js Start
    ================================ */

        function updatePaymentMethod() {
            let paymentMethod = $("input[name='pay-method']:checked").val();
            $(".payment").html(paymentMethod);
        }

        // Initial load
        updatePaymentMethod();

        // On click of radio option
        $(".checkout-radio-single input[name='pay-method']").on("change", function() {
            updatePaymentMethod();
        });

        /* ================================
       Additional Quantity Controls Js Start
    ================================ */

        const inputs = document.querySelectorAll('#qty, #qty2, #qty3');
        const btnminus = document.querySelectorAll('.qtyminus');
        const btnplus = document.querySelectorAll('.qtyplus');

        if (inputs.length > 0 && btnminus.length > 0 && btnplus.length > 0) {

            inputs.forEach(function(input, index) {
                const min = Number(input.getAttribute('min'));
                const max = Number(input.getAttribute('max'));
                const step = Number(input.getAttribute('step'));

                function qtyminus(e) {
                    const current = Number(input.value);
                    const newval = (current - step);
                    if (newval < min) {
                        newval = min;
                    } else if (newval > max) {
                        newval = max;
                    }
                    input.value = Number(newval);
                    e.preventDefault();
                }

                function qtyplus(e) {
                    const current = Number(input.value);
                    const newval = (current + step);
                    if (newval > max) newval = max;
                    input.value = Number(newval);
                    e.preventDefault();
                }

                btnminus[index].addEventListener('click', qtyminus);
                btnplus[index].addEventListener('click', qtyplus);
            });
        }

        /* ================================
        Mouse Cursor Animation Js Start
    ================================ */

        if ($(".mouseCursor").length > 0) {
            function itCursor() {
                var myCursor = jQuery(".mouseCursor");
                if (myCursor.length) {
                    if ($("body")) {
                        const e = document.querySelector(".cursor-inner"),
                            t = document.querySelector(".cursor-outer");
                        let n, i = 0,
                            o = !1;
                        window.onmousemove = function(s) {
                            if (!o) {
                                t.style.transform = "translate(" + s.clientX + "px, " + s.clientY + "px)";
                            }
                            e.style.transform = "translate(" + s.clientX + "px, " + s.clientY + "px)";
                            n = s.clientY;
                            i = s.clientX;
                        };
                        $("body").on("mouseenter", "button, a, .cursor-pointer", function() {
                            e.classList.add("cursor-hover");
                            t.classList.add("cursor-hover");
                        });
                        $("body").on("mouseleave", "button, a, .cursor-pointer", function() {
                            if (!($(this).is("a", "button") && $(this).closest(".cursor-pointer").length)) {
                                e.classList.remove("cursor-hover");
                                t.classList.remove("cursor-hover");
                            }
                        });
                        e.style.visibility = "visible";
                        t.style.visibility = "visible";
                    }
                }
            }
            itCursor();
        }

        /* ================================
            Back To Top Button Js Start
        ================================ */
        $windowOn.on('scroll', function() {
            var windowScrollTop = $(this).scrollTop();
            var windowHeight = $(window).height();
            var documentHeight = $(document).height();

            if (windowScrollTop + windowHeight >= documentHeight - 10) {
                $("#back-top").addClass("show");
            } else {
                $("#back-top").removeClass("show");
            }
        });

        $documentOn.on('click', '#back-top', function() {
            $('html, body').animate({
                scrollTop: 0
            }, 800);
            return false;
        });

        /* ================================
           Search Popup Toggle Js Start
        ================================ */

        if ($(".search-toggler").length) {
            $(".search-toggler").on("click", function(e) {
                e.preventDefault();
                $(".search-popup").toggleClass("active");
                $("body").toggleClass("locked");
            });
        }


        /* ================================
           Smooth Scroller And Title Animation Js Start
        ================================ */
        if ($('#smooth-wrapper').length && $('#smooth-content').length) {
            gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

            gsap.config({
                nullTargetWarn: false,
            });

            let smoother = ScrollSmoother.create({
                wrapper: "#smooth-wrapper",
                content: "#smooth-content",
                smooth: 2,
                effects: true,
                smoothTouch: 0.1,
                normalizeScroll: false,
                ignoreMobileResize: true,
            });
        }

        /* ================================
       Text Anim Js Start
    ================================ */

        if (
            typeof SplitText !== "undefined" &&
            document.querySelectorAll(".split-title").length > 0
        ) {
            document.querySelectorAll(".split-title").forEach((title) => {

                // split by words + chars (IMPORTANT)
                const split = new SplitText(title, {
                    type: "words,chars"
                });

                // add class to chars
                split.chars.forEach((char) => {
                    char.classList.add("char");
                });

                // GSAP animation
                gsap.to(split.chars, {
                    scrollTrigger: {
                        trigger: title,
                        start: "top 90%",
                        toggleActions: "play none none none"
                    },
                    duration: 0.8,
                    clipPath: "inset(0% 0% -15% 0%)",
                    x: 0,
                    opacity: 1,
                    ease: "power4.out",
                    stagger: 0.03
                });

            });
        }

        if (typeof gsap !== "undefined") {
            gsap.registerPlugin(ScrollTrigger, SplitText);

            let mm = gsap.matchMedia();

            mm.add("(min-width: 1200px)", () => {

                let splits = [];

                // ===== tz-sub-tilte =====
                $('.tz-sub-tilte').each(function(index, el) {

                    let split = new SplitText(el, {
                        type: "lines,words,chars",
                        linesClass: "split-line"
                    });

                    splits.push(split);

                    gsap.set(split.chars, {
                        opacity: 0,
                        x: 7
                    });

                    gsap.to(split.chars, {
                        scrollTrigger: {
                            trigger: el,
                            start: "top 90%",
                            end: "top 60%",
                            scrub: 1
                        },
                        x: 0,
                        opacity: 1,
                        duration: 0.7,
                        stagger: 0.2
                    });
                });

                // ===== tz-itm-title =====
                $('.tz-itm-title').each(function(index, el) {

                    let split = new SplitText(el, {
                        type: "lines,words,chars",
                        linesClass: "split-line"
                    });

                    splits.push(split);

                    gsap.set(split.chars, {
                        opacity: 0.3,
                        x: -7
                    });

                    gsap.to(split.chars, {
                        scrollTrigger: {
                            trigger: el,
                            start: "top 92%",
                            end: "top 60%",
                            scrub: 1
                        },
                        x: 0,
                        opacity: 1,
                        duration: 0.7,
                        stagger: 0.2
                    });
                });

                // ðŸ”¥ MOST IMPORTANT PART
                ScrollTrigger.refresh();

                // ðŸ”¥ cleanup on breakpoint change
                return () => {
                    splits.forEach(split => split.revert());
                    ScrollTrigger.getAll().forEach(st => st.kill());
                };

            });
        }

        /* ================================
          Text Invert Js Start
        ================================ */

        const split2 = new SplitText(".text_invert-2", {
            type: "lines"
        });

        split2.lines.forEach((target) => {
            gsap.to(target, {
                backgroundPositionX: 0,
                ease: "none",
                scrollTrigger: {
                    trigger: target,
                    scrub: 1,
                    start: 'top 85%',
                    end: "bottom center",
                }
            });
        });



    }); // End Document Ready Function


    /* ================================
       Preloader Js Start
    ================================ */
    $windowOn.on('load', function() {
        $(".preloader").fadeOut(600);
    });



})(jQuery);  // End jQuery