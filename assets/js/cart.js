(function () {
    var STORAGE_KEY = "foodiy_cart";

    function getBasePath() {
        var scripts = document.querySelectorAll('script[src*="components/layout.js"], script[src*="assets/js/cart.js"]');
        for (var i = 0; i < scripts.length; i++) {
            var src = scripts[i].getAttribute("src") || "";
            if (src.indexOf("../") === 0) return "../";
        }
        return "";
    }

    var BASE = getBasePath();

    function loadCart() {
        try {
            var raw = localStorage.getItem(STORAGE_KEY);
            var parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch (e) {
            return [];
        }
    }

    function saveCart(cart) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
        } catch (e) {}
    }

    function getTotals(cart) {
        var count = 0;
        var subtotal = 0;
        for (var i = 0; i < cart.length; i++) {
            var qty = Math.max(1, parseInt(cart[i].qty, 10) || 1);
            var price = parseFloat(cart[i].price) || 0;
            count += qty;
            subtotal += qty * price;
        }
        return { count: count, subtotal: subtotal };
    }

    function formatMoney(amount) {
        return "₹" + Math.round(amount).toLocaleString("en-IN");
    }

    function normalizeImage(src) {
        if (!src) return "assets/img/food-01.png";
        return src.replace(/^(\.\.\/)+/, "");
    }

    function slugify(text) {
        return String(text || "item")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "");
    }

    function addItem(item) {
        var cart = loadCart();
        var existing = null;
        for (var i = 0; i < cart.length; i++) {
            if (cart[i].id === item.id) {
                existing = cart[i];
                break;
            }
        }
        if (existing) {
            existing.qty += item.qty;
        } else {
            cart.push({
                id: item.id,
                name: item.name,
                price: item.price,
                image: normalizeImage(item.image),
                qty: item.qty
            });
        }
        saveCart(cart);
        renderBottomPopup(true);
        renderCheckoutCart();
        renderShopCartTable();
    }

    function updateItemQty(id, newQty) {
        var cart = loadCart();
        var qty = parseInt(newQty, 10);
        if (isNaN(qty) || qty < 1) {
            cart = cart.filter(function (item) { return item.id !== id; });
        } else {
            for (var i = 0; i < cart.length; i++) {
                if (cart[i].id === id) {
                    cart[i].qty = qty;
                    break;
                }
            }
        }
        saveCart(cart);
        renderBottomPopup(false);
        renderCheckoutCart();
        renderShopCartTable();
    }

    function removeItem(id) {
        var cart = loadCart().filter(function (item) { return item.id !== id; });
        saveCart(cart);
        renderBottomPopup(false);
        renderCheckoutCart();
        renderShopCartTable();
    }

    function injectStyles() {
        if (document.getElementById("foodiy-cart-styles")) return;
        var style = document.createElement("style");
        style.id = "foodiy-cart-styles";
        style.textContent = [
            "#foodiy-cart-popup {",
            "  position: fixed;",
            "  bottom: 24px;",
            "  left: 50%;",
            "  transform: translateX(-50%) translateY(20px);",
            "  z-index: 99999;",
            "  display: none;",
            "  align-items: center;",
            "  gap: 16px;",
            "  background: #141414;",
            "  color: #ffffff;",
            "  padding: 12px 20px;",
            "  border-radius: 50px;",
            "  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.28);",
            "  border: 1px solid rgba(255, 255, 255, 0.14);",
            "  cursor: pointer;",
            "  opacity: 0;",
            "  transition: opacity 0.25s ease, transform 0.25s ease;",
            "  font-family: inherit;",
            "  max-width: calc(100vw - 32px);",
            "}",
            "#foodiy-cart-popup.is-visible {",
            "  display: flex;",
            "  opacity: 1;",
            "  transform: translateX(-50%) translateY(0);",
            "}",
            "#foodiy-cart-popup.is-bump {",
            "  transform: translateX(-50%) scale(1.05);",
            "}",
            "#foodiy-cart-popup .fcp-icon {",
            "  position: relative;",
            "  width: 38px;",
            "  height: 38px;",
            "  border-radius: 50%;",
            "  background: var(--theme, #ff5e14);",
            "  color: #fff;",
            "  display: inline-flex;",
            "  align-items: center;",
            "  justify-content: center;",
            "  font-size: 16px;",
            "  flex-shrink: 0;",
            "}",
            "#foodiy-cart-popup .fcp-badge {",
            "  position: absolute;",
            "  top: -5px;",
            "  right: -5px;",
            "  min-width: 20px;",
            "  height: 20px;",
            "  padding: 0 5px;",
            "  border-radius: 999px;",
            "  background: #ffffff;",
            "  color: #141414;",
            "  font-size: 11px;",
            "  font-weight: 700;",
            "  display: inline-flex;",
            "  align-items: center;",
            "  justify-content: center;",
            "}",
            "#foodiy-cart-popup .fcp-info {",
            "  display: flex;",
            "  flex-direction: column;",
            "  line-height: 1.25;",
            "}",
            "#foodiy-cart-popup .fcp-count {",
            "  font-size: 14px;",
            "  font-weight: 600;",
            "  color: #ffffff;",
            "}",
            "#foodiy-cart-popup .fcp-sub {",
            "  font-size: 12px;",
            "  color: #cfcfcf;",
            "}",
            "#foodiy-cart-popup .fcp-cta {",
            "  background: var(--theme, #ff5e14);",
            "  color: #ffffff;",
            "  padding: 8px 16px;",
            "  border-radius: 999px;",
            "  font-size: 13px;",
            "  font-weight: 600;",
            "  white-space: nowrap;",
            "}",
            ".checkout-cart-box {",
            "  background: #ffffff;",
            "  border: 1px solid #e6e6e6;",
            "  border-radius: 10px;",
            "  padding: 28px;",
            "  margin-bottom: 30px;",
            "}",
            ".checkout-cart-box h2 {",
            "  margin-bottom: 18px;",
            "}",
            ".checkout-cart-item {",
            "  display: flex;",
            "  align-items: center;",
            "  justify-content: space-between;",
            "  gap: 14px;",
            "  padding: 14px 0;",
            "  border-bottom: 1px solid #eeeeee;",
            "  flex-wrap: wrap;",
            "}",
            ".checkout-cart-item:last-child {",
            "  border-bottom: none;",
            "}",
            ".checkout-cart-item-left {",
            "  display: flex;",
            "  align-items: center;",
            "  gap: 14px;",
            "  flex: 1 1 220px;",
            "}",
            ".checkout-cart-item-left img {",
            "  width: 60px;",
            "  height: 60px;",
            "  object-fit: cover;",
            "  border-radius: 8px;",
            "  background: #f6f6f6;",
            "}",
            ".checkout-cart-item-title {",
            "  font-weight: 600;",
            "  font-size: 16px;",
            "  color: #141414;",
            "  margin: 0 0 4px;",
            "}",
            ".checkout-cart-item-unit {",
            "  font-size: 13px;",
            "  color: #666666;",
            "}",
            ".checkout-cart-qty {",
            "  display: inline-flex;",
            "  align-items: center;",
            "  border: 1px solid #dddddd;",
            "  border-radius: 6px;",
            "  overflow: hidden;",
            "}",
            ".checkout-cart-qty button {",
            "  width: 32px;",
            "  height: 32px;",
            "  border: none;",
            "  background: #f5f5f5;",
            "  color: #141414;",
            "  font-weight: 700;",
            "  cursor: pointer;",
            "}",
            ".checkout-cart-qty input {",
            "  width: 42px;",
            "  height: 32px;",
            "  border: none;",
            "  text-align: center;",
            "  font-weight: 600;",
            "  color: #141414;",
            "}",
            ".checkout-cart-subtotal {",
            "  font-weight: 700;",
            "  min-width: 78px;",
            "  text-align: right;",
            "  color: #141414;",
            "}",
            ".checkout-cart-remove {",
            "  border: none;",
            "  background: transparent;",
            "  color: #c9302c;",
            "  font-size: 18px;",
            "  cursor: pointer;",
            "  padding: 4px 8px;",
            "}",
            ".checkout-cart-summary {",
            "  margin-top: 18px;",
            "  padding-top: 16px;",
            "  border-top: 2px solid #141414;",
            "  display: flex;",
            "  justify-content: space-between;",
            "  align-items: center;",
            "  flex-wrap: wrap;",
            "  gap: 12px;",
            "}",
            ".checkout-payment-alert {",
            "  margin-top: 16px;",
            "  padding: 14px 18px;",
            "  border-radius: 8px;",
            "  display: none;",
            "}",
            ".checkout-payment-alert.is-success {",
            "  display: block;",
            "  background: #e8f7ee;",
            "  border: 1px solid #2e8b57;",
            "  color: #1d5c39;",
            "}",
            ".checkout-payment-alert.is-error {",
            "  display: block;",
            "  background: #fdecec;",
            "  border: 1px solid #d9534f;",
            "  color: #9b2c2a;",
            "}"
        ].join("\n");
        document.head.appendChild(style);
    }

    function ensureBottomPopup() {
        var popup = document.getElementById("foodiy-cart-popup");
        if (popup) return popup;
        popup = document.createElement("div");
        popup.id = "foodiy-cart-popup";
        popup.setAttribute("role", "button");
        popup.setAttribute("tabindex", "0");
        popup.innerHTML = [
            '<span class="fcp-icon"><i class="fa-solid fa-cart-arrow-down"></i><span class="fcp-badge">0</span></span>',
            '<span class="fcp-info">',
            '  <span class="fcp-count">0 Items Added</span>',
            '  <span class="fcp-sub">Total: ₹0</span>',
            '</span>',
            '<span class="fcp-cta">Checkout <i class="fa-solid fa-arrow-right"></i></span>'
        ].join("");
        popup.addEventListener("click", function () {
            window.location.href = BASE + "shop/checkout.html";
        });
        popup.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                window.location.href = BASE + "shop/checkout.html";
            }
        });
        document.body.appendChild(popup);
        return popup;
    }

    function renderBottomPopup(animate) {
        var onCheckout = window.location.pathname.indexOf("checkout.html") !== -1;
        var cart = loadCart();
        var totals = getTotals(cart);
        var popup = ensureBottomPopup();

        if (totals.count === 0 || onCheckout) {
            popup.classList.remove("is-visible");
            popup.style.display = "none";
            return;
        }

        popup.querySelector(".fcp-badge").textContent = totals.count;
        popup.querySelector(".fcp-count").textContent =
            totals.count + (totals.count === 1 ? " Item in Cart" : " Items in Cart");
        popup.querySelector(".fcp-sub").textContent = "Total: " + formatMoney(totals.subtotal);

        popup.style.display = "flex";
        requestAnimationFrame(function () {
            popup.classList.add("is-visible");
            if (animate) {
                popup.classList.add("is-bump");
                setTimeout(function () {
                    popup.classList.remove("is-bump");
                }, 220);
            }
        });
    }

    function bindAddToCartButtons() {
        document.addEventListener("click", function (e) {
            var shopBtn = e.target.closest(".shop-inner-itemss .cart-btn");
            if (shopBtn) {
                e.preventDefault();
                var card = shopBtn.closest(".shop-inner-itemss");
                var nameEl = card.querySelector(".title-24 a, .title-24");
                var priceEl = card.querySelector(".doller");
                var imgEl = card.querySelector(".food-thumb img");
                var name = nameEl ? nameEl.textContent.trim() : "Food Item";
                var price = priceEl ? parseFloat(priceEl.textContent.replace(/[^0-9.]/g, "")) || 0 : 0;
                var img = imgEl ? imgEl.getAttribute("src") : "";
                addItem({
                    id: slugify(name),
                    name: name,
                    price: price,
                    image: img,
                    qty: 1
                });
                return;
            }

            var detailBtn = e.target.closest(".product-details-content .shop-btn");
            if (detailBtn) {
                e.preventDefault();
                var container = detailBtn.closest(".product-details-content");
                var titleEl = container.querySelector("h2");
                var priceLi = container.querySelector(".price-list li");
                var qtyInput = container.querySelector("#qty2");
                var activeImg = document.querySelector(".shop-details-image .tab-pane.active img");
                var dName = titleEl ? titleEl.textContent.trim() : "Food Item";
                var dPrice = priceLi ? parseFloat(priceLi.textContent.replace(/[^0-9.]/g, "")) || 0 : 0;
                var dQty = qtyInput ? Math.max(1, parseInt(qtyInput.value, 10) || 1) : 1;
                var dImg = activeImg ? activeImg.getAttribute("src") : "";
                addItem({
                    id: slugify(dName),
                    name: dName,
                    price: dPrice,
                    image: dImg,
                    qty: dQty
                });
            }
        });
    }

    function renderCheckoutCart() {
        var box = document.getElementById("checkout-cart-items");
        if (!box) return;

        var cart = loadCart();
        var totals = getTotals(cart);
        var summaryEl = document.getElementById("checkout-cart-summary");

        if (cart.length === 0) {
            box.innerHTML = '<p style="margin:0;color:#666;">Your cart is empty. <a href="' + BASE + 'shop/shop.html" style="color:var(--theme,#ff5e14);font-weight:600;">Browse items in Shop</a>.</p>';
            if (summaryEl) summaryEl.style.display = "none";
            return;
        }

        if (summaryEl) summaryEl.style.display = "flex";
        box.innerHTML = cart.map(function (item) {
            var itemTotal = item.price * item.qty;
            return [
                '<div class="checkout-cart-item" data-id="' + item.id + '">',
                '  <div class="checkout-cart-item-left">',
                '    <img src="' + BASE + normalizeImage(item.image) + '" alt="' + item.name.replace(/"/g, "&quot;") + '">',
                '    <div>',
                '      <p class="checkout-cart-item-title">' + item.name + '</p>',
                '      <span class="checkout-cart-item-unit">' + formatMoney(item.price) + ' each</span>',
                '    </div>',
                '  </div>',
                '  <div class="checkout-cart-qty">',
                '    <button type="button" class="cc-dec" aria-label="Decrease quantity">-</button>',
                '    <input type="number" min="1" class="cc-qty-input" value="' + item.qty + '">',
                '    <button type="button" class="cc-inc" aria-label="Increase quantity">+</button>',
                '  </div>',
                '  <div class="checkout-cart-subtotal">' + formatMoney(itemTotal) + '</div>',
                '  <button type="button" class="checkout-cart-remove cc-remove" aria-label="Remove item"><i class="fas fa-times"></i></button>',
                '</div>'
            ].join("");
        }).join("");

        var countEl = document.getElementById("checkout-total-count");
        var totalEl = document.getElementById("checkout-total-amount");
        if (countEl) countEl.textContent = totals.count + (totals.count === 1 ? " item" : " items");
        if (totalEl) totalEl.textContent = formatMoney(totals.subtotal);
    }

    function bindCheckoutEvents() {
        var box = document.getElementById("checkout-cart-items");
        if (box) {
            box.addEventListener("click", function (e) {
                var row = e.target.closest(".checkout-cart-item");
                if (!row) return;
                var id = row.getAttribute("data-id");
                var input = row.querySelector(".cc-qty-input");
                var current = parseInt(input.value, 10) || 1;

                if (e.target.closest(".cc-dec")) {
                    updateItemQty(id, current - 1);
                } else if (e.target.closest(".cc-inc")) {
                    updateItemQty(id, current + 1);
                } else if (e.target.closest(".cc-remove")) {
                    removeItem(id);
                }
            });

            box.addEventListener("change", function (e) {
                if (e.target.classList.contains("cc-qty-input")) {
                    var row = e.target.closest(".checkout-cart-item");
                    if (!row) return;
                    updateItemQty(row.getAttribute("data-id"), e.target.value);
                }
            });
        }

        var paymentBox = document.getElementById("checkout-payment-box");
        var codPanel = document.getElementById("pay-panel-cod");
        var upiPanel = document.getElementById("pay-panel-upi");
        var cardPanel = document.getElementById("pay-panel-card");
        var saveWrap = document.getElementById("pay-save-wrap");
        var methodRadios = document.querySelectorAll("input[name='pay-method']");

        function updatePaymentPanels() {
            var selected = document.querySelector("input[name='pay-method']:checked");
            if (!paymentBox || !selected) return;
            paymentBox.style.display = "block";
            if (codPanel) codPanel.style.display = selected.id === "payCod" ? "block" : "none";
            if (upiPanel) upiPanel.style.display = selected.id === "payUpi" ? "flex" : "none";
            if (cardPanel) cardPanel.style.display = selected.id === "payCard" ? "flex" : "none";
            if (saveWrap) saveWrap.style.display = selected.id === "payCard" ? "flex" : "none";
        }

        for (var i = 0; i < methodRadios.length; i++) {
            methodRadios[i].addEventListener("change", updatePaymentPanels);
        }

        var upiButtons = document.querySelectorAll(".upi-app-btn");
        for (var j = 0; j < upiButtons.length; j++) {
            upiButtons[j].addEventListener("click", function () {
                var upiInput = document.getElementById("userUpiId");
                if (!upiInput) return;
                var suffix = this.getAttribute("data-suffix") || "@upi";
                var phoneVal = ((document.getElementById("userPhone") || {}).value || "").replace(/\D/g, "");
                var current = upiInput.value.trim();
                var handle = current ? current.split("@")[0] : (phoneVal || "yourname");
                upiInput.value = handle + suffix;
                upiInput.focus();
            });
        }

        var payBtn = document.getElementById("checkout-pay-btn");
        if (payBtn) {
            payBtn.addEventListener("click", function (e) {
                e.preventDefault();
                var alertBox = document.getElementById("checkout-payment-alert");
                var cart = loadCart();
                var totals = getTotals(cart);

                if (cart.length === 0) {
                    if (alertBox) {
                        alertBox.className = "checkout-payment-alert is-error";
                        alertBox.innerHTML = "Your cart is empty. Please add at least one item before paying.";
                    }
                    return;
                }

                var firstName = (document.getElementById("userFirstName") || {}).value || "";
                var email = (document.getElementById("userCheckEmail") || {}).value || "";
                var phone = ((document.getElementById("userPhone") || {}).value || "").replace(/\D/g, "");
                var pincode = ((document.getElementById("userPincode") || {}).value || "").replace(/\D/g, "");

                if (!firstName.trim() || !email.trim()) {
                    if (alertBox) {
                        alertBox.className = "checkout-payment-alert is-error";
                        alertBox.innerHTML = "Please enter your First Name and Email in the Billing address section before paying.";
                    }
                    return;
                }

                if (phone && phone.length !== 10) {
                    if (alertBox) {
                        alertBox.className = "checkout-payment-alert is-error";
                        alertBox.innerHTML = "Please enter a valid 10-digit Indian mobile number.";
                    }
                    return;
                }

                if (pincode && pincode.length !== 6) {
                    if (alertBox) {
                        alertBox.className = "checkout-payment-alert is-error";
                        alertBox.innerHTML = "Please enter a valid 6-digit Indian PIN Code.";
                    }
                    return;
                }

                var selectedMethod = document.querySelector("input[name='pay-method']:checked");
                if (!selectedMethod) {
                    if (alertBox) {
                        alertBox.className = "checkout-payment-alert is-error";
                        alertBox.innerHTML = "Please select a payment method.";
                    }
                    return;
                }

                if (selectedMethod.id === "payUpi") {
                    var upiId = ((document.getElementById("userUpiId") || {}).value || "").trim();
                    if (!upiId || upiId.indexOf("@") === -1) {
                        if (alertBox) {
                            alertBox.className = "checkout-payment-alert is-error";
                            alertBox.innerHTML = "Please enter a valid UPI ID (e.g. yourname@upi).";
                        }
                        return;
                    }
                } else if (selectedMethod.id === "payCard") {
                    var cardNum = ((document.getElementById("userCardNumber") || {}).value || "").trim();
                    var cardDate = ((document.getElementById("userCardDate") || {}).value || "").trim();
                    var cardCvc = ((document.getElementById("userCvc") || {}).value || "").trim();
                    var cardName = ((document.getElementById("userCardName") || {}).value || "").trim();
                    if (!cardNum || !cardDate || !cardCvc || !cardName) {
                        if (alertBox) {
                            alertBox.className = "checkout-payment-alert is-error";
                            alertBox.innerHTML = "Please fill in all Card (Credit or Debit) details.";
                        }
                        return;
                    }
                }

                var methodText = selectedMethod.value;

                saveCart([]);
                renderBottomPopup(false);
                renderCheckoutCart();

                if (alertBox) {
                    alertBox.className = "checkout-payment-alert is-success";
                    alertBox.innerHTML =
                        "<strong>Order Confirmed!</strong> Thank you, " +
                        firstName.trim() +
                        ". Total <strong>" +
                        formatMoney(totals.subtotal) +
                        "</strong> (" +
                        totals.count +
                        (totals.count === 1 ? " item" : " items") +
                        ") via <strong>" +
                        methodText +
                        "</strong>.";
                }
            });
        }
    }

    function renderShopCartTable() {
        var tbody = document.querySelector(".cart-list-area tbody");
        if (!tbody) return;
        var cart = loadCart();
        if (cart.length === 0) return;

        tbody.innerHTML = cart.map(function (item) {
            return [
                '<tr class="align-items-center py-3" data-id="' + item.id + '">',
                '  <td>',
                '    <div class="cart-item-thumb d-flex align-items-center gap-4">',
                '      <i class="fas fa-times sc-remove" style="cursor:pointer;"></i>',
                '      <img class="w-100" src="' + BASE + normalizeImage(item.image) + '" alt="' + item.name.replace(/"/g, "&quot;") + '">',
                '      <span class="head text-nowrap">' + item.name + '</span>',
                '    </div>',
                '  </td>',
                '  <td class="text-center"><span class="price-usd">' + formatMoney(item.price) + ' USD</span></td>',
                '  <td class="price-quantity text-center">',
                '    <div class="quantity d-inline-flex align-items-center justify-content-center gap-1 py-2 px-4 border n50-border_20 text-sm">',
                '      <button type="button" class="sc-dec"><i class="fal fa-minus"></i></button>',
                '      <input type="text" value="' + item.qty + '" class="quantityValue sc-qty-input">',
                '      <button type="button" class="sc-inc"><i class="fal fa-plus"></i></button>',
                '    </div>',
                '  </td>',
                '  <td class="text-center"><span class="price-usd">' + formatMoney(item.price * item.qty) + ' USD</span></td>',
                '</tr>'
            ].join("");
        }).join("");

        var totals = getTotals(cart);
        var subEl = document.querySelector(".cart-total-items .subtotal");
        var totEl = document.querySelector(".cart-total-items .price");
        if (subEl) subEl.textContent = formatMoney(totals.subtotal) + " USD";
        if (totEl) totEl.textContent = formatMoney(totals.subtotal) + " USD";

        if (!tbody.dataset.bound) {
            tbody.dataset.bound = "1";
            tbody.addEventListener("click", function (e) {
                var row = e.target.closest("tr[data-id]");
                if (!row) return;
                var id = row.getAttribute("data-id");
                var input = row.querySelector(".sc-qty-input");
                var current = parseInt(input.value, 10) || 1;
                if (e.target.closest(".sc-dec")) updateItemQty(id, current - 1);
                else if (e.target.closest(".sc-inc")) updateItemQty(id, current + 1);
                else if (e.target.closest(".sc-remove")) removeItem(id);
            });
        }
    }

    function init() {
        injectStyles();
        renderBottomPopup(false);
        bindAddToCartButtons();
        renderCheckoutCart();
        bindCheckoutEvents();
        renderShopCartTable();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
