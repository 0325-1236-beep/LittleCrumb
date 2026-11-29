const products = [
    {
        id: "berry",
        name: "Berry Cloud",
        type: "Fruit",
        description: "Tart berries, soft vanilla cream & a little sunshine.",
        price: 185,
        emoji: "🫐",
        image: "https://images.unsplash.com/photo-1784638865161-6c2d56b8599f?auto=format&fit=crop&w=1000&q=85",
        tone: "#f0e8f5",
        badge: "HOUSE FAVORITE",
    },
    {
        id: "apple",
        name: "Apple Crumble",
        type: "Fruit",
        description: "Warm cinnamon apples under a buttery, golden crumble.",
        price: 165,
        emoji: "🍎",
        image: "https://images.unsplash.com/photo-1644255189648-7f7434243dde?auto=format&fit=crop&w=1000&q=85",
        tone: "#f8e8df",
        badge: "FRESH TODAY",
    },
    {
        id: "lemon",
        name: "Lemon Daydream",
        type: "Cream",
        description: "Bright lemon curd with a cloud of toasted meringue.",
        price: 175,
        emoji: "🍋",
        image: "https://images.unsplash.com/photo-1765992314341-48ba688f8d49?auto=format&fit=crop&w=1000&q=85",
        tone: "#f7f0d9",
        badge: "A LITTLE ZESTY",
    },
    {
        id: "choco",
        name: "Choco Hug",
        type: "Cream",
        description: "Silky chocolate filling in our flaky, happy crust.",
        price: 195,
        emoji: "🍫",
        image: "https://images.unsplash.com/photo-1496775107177-d18889b446f7?auto=format&fit=crop&w=1000&q=85",
        tone: "#f3e4dd",
        badge: "RICH & LOVELY",
    },
    {
        id: "peach",
        name: "Peach Picnic",
        type: "Fruit",
        description: "Sweet peaches, a hint of honey, and a crumbly top.",
        price: 180,
        emoji: "🍑",
        image: "https://images.unsplash.com/photo-1696824818288-83fd13091064?auto=format&fit=crop&w=1000&q=85",
        tone: "#fae8df",
        badge: "SEASONAL",
    },
    {
        id: "mushroom",
        name: "Mushroom Melt",
        type: "Savory",
        description: "Creamy mushrooms, herbs & a cozy flaky crust.",
        price: 205,
        emoji: "🍄",
        image: "https://images.unsplash.com/photo-1509456592530-5d38e33f3fdd?auto=format&fit=crop&w=1000&q=85",
        tone: "#e9eee2",
        badge: "SAVORY LOVE",
    },
    {
        id: "cherry",
        name: "Cherry Sweetheart",
        type: "Fruit",
        description: "Juicy cherries tucked under a golden, buttery crust.",
        price: 185,
        emoji: "🍒",
        image: "https://images.unsplash.com/photo-1546549158-993c3d92d592?auto=format&fit=crop&w=1000&q=85",
        tone: "#f8e4e4",
        badge: "BERRY SWEET",
    },
    {
        id: "custard",
        name: "Custard Daydream",
        type: "Cream",
        description: "Smooth vanilla custard in a tender, golden tart shell.",
        price: 170,
        emoji: "🍮",
        image: "https://images.unsplash.com/photo-1720117949648-1debd806cae0?auto=format&fit=crop&w=1000&q=85",
        tone: "#f7f0d9",
        badge: "SOFT & CREAMY",
    },
    {
        id: "raspberry",
        name: "Raspberry Kiss",
        type: "Cream",
        description: "Raspberries and silky white chocolate meet in a flaky crust.",
        price: 195,
        emoji: "🍓",
        image: "https://images.unsplash.com/photo-1574198998217-deedebc22a4a?auto=format&fit=crop&w=1000&q=85",
        tone: "#f5e6eb",
        badge: "A LITTLE FANCY",
    },
];

const DELIVERY_FEE = 45;

function loadFromStorage(key, fallback) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return value ?? fallback;
    } catch {
        return fallback;
    }
}

function saveToStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function formatPeso(value) {
    return `₱${Number(value).toFixed(2)}`;
}

let account = loadFromStorage("littleCrumbAccount", {
    name: "Mia Santos",
    email: "mia@example.com",
    address: "",
    password: "",
});
let accounts = loadFromStorage("littleCrumbAccounts", []);
let signedIn = loadFromStorage("littleCrumbSignedIn", false) === true;
let authMode = "signin";
let basket = loadFromStorage("littleCrumbBasket", {});
let orders = loadFromStorage("littleCrumbOrders", []);
let activeCategory = "All";

if (
    account.password &&
    !accounts.some((savedAccount) => savedAccount.email.toLowerCase() === account.email.toLowerCase())
) {
    accounts.push(account);
}

const productGrid = document.querySelector("#product-grid");

function saveAccount(previousEmail = account.email) {
    saveToStorage("littleCrumbAccount", account);

    const accountIndex = accounts.findIndex(
        (savedAccount) => savedAccount.email.toLowerCase() === previousEmail.toLowerCase(),
    );

    if (accountIndex === -1) {
        accounts.push(account);
    } else {
        accounts[accountIndex] = account;
    }

    saveToStorage("littleCrumbAccounts", accounts);
}

function renderMenu() {
    const visibleProducts =
        activeCategory === "All"
            ? products
            : products.filter((product) => product.type === activeCategory);

    productGrid.innerHTML = visibleProducts
        .map(
            (product) => `
                <article
                    class="product-card"
                    data-product="${product.id}"
                    tabindex="0"
                    aria-label="View ${product.name}"
                >
                    <div class="product-art" style="background:${product.tone}">
                        <span class="product-badge">${product.badge}</span>
                        <img
                            class="product-photo"
                            src="${product.image}"
                            alt="${product.name}"
                            loading="lazy"
                            onerror="this.style.display='none';this.nextElementSibling.style.display='grid'"
                        >
                        <span class="product-emoji fallback-emoji" style="display:none">
                            ${product.emoji}
                        </span>
                    </div>
                    <div class="product-info">
                        <h3>${product.name}</h3>
                        <p>${product.description}</p>
                        <div class="product-bottom">
                            <span class="product-price">${formatPeso(product.price)}</span>
                            <button
                                class="add-button"
                                data-add="${product.id}"
                                aria-label="Add ${product.name} to basket"
                            >+</button>
                        </div>
                    </div>
                </article>
            `,
        )
        .join("");

    productGrid.querySelectorAll("[data-product]").forEach((card) => {
        card.addEventListener("click", (event) => {
            if (!event.target.closest("[data-add]")) {
                openProduct(card.dataset.product);
            }
        });

        card.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openProduct(card.dataset.product);
            }
        });
    });

    productGrid.querySelectorAll("[data-add]").forEach((button) => {
        button.addEventListener("click", (event) => {
            event.stopPropagation();
            addToBasket(button.dataset.add);
            showToast("A little pie was added ♡");
        });
    });
}

function openProduct(productId) {
    const product = products.find((item) => item.id === productId);
    if (!product) return;

    const image = document.querySelector("#modal-product-image");
    image.src = product.image;
    image.alt = product.name;
    image.onerror = () => image.classList.add("image-failed");
    image.classList.remove("image-failed");

    document.querySelector("#modal-product-badge").textContent = product.badge;
    document.querySelector("#modal-product-name").textContent = product.name;
    document.querySelector("#modal-product-description").textContent = product.description;
    document.querySelector("#modal-product-price").textContent = formatPeso(product.price);
    document.querySelector("#modal-buy").dataset.product = product.id;
    document.querySelector("#product-modal").classList.remove("hidden");
}

function addToBasket(productId) {
    basket[productId] = (basket[productId] || 0) + 1;
    saveToStorage("littleCrumbBasket", basket);
    renderBasket();
}

function renderBasket() {
    const basketProducts = products.filter((product) => basket[product.id]);
    const itemCount = basketProducts.reduce((total, product) => total + basket[product.id], 0);
    const subtotal = basketProducts.reduce(
        (total, product) => total + product.price * basket[product.id],
        0,
    );
    const total = subtotal + (itemCount > 0 ? DELIVERY_FEE : 0);

    document.querySelector("#nav-count").textContent = itemCount;
    document.querySelector("#basket-items-label").textContent =
        `${itemCount} ${itemCount === 1 ? "item" : "items"}`;
    document.querySelector("#subtotal").textContent = formatPeso(subtotal);
    document.querySelector("#total").textContent = formatPeso(total);

    const basketList = document.querySelector("#basket-list");

    if (basketProducts.length === 0) {
        basketList.innerHTML = `
            <div class="empty-state">
                <span class="empty-basket-icon">
                    <svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M3.5 8h17l-1.7 11H5.2L3.5 8Z" />
                        <path d="m8 8 4-5 4 5M8.5 11v5m7-5v5" />
                    </svg>
                </span>
                <h3>Your basket is waiting for a pie.</h3>
                <p>Go on, pick a little something lovely.</p>
            </div>
        `;
        return;
    }

    basketList.innerHTML = basketProducts
        .map(
            (product) => `
                <div class="basket-row">
                    <div class="basket-thumb" style="background:${product.tone}">
                        <img
                            src="${product.image}"
                            alt="${product.name}"
                            onerror="this.style.display='none';this.nextElementSibling.style.display='grid'"
                        >
                        <span style="display:none">${product.emoji}</span>
                    </div>
                    <div>
                        <h3>${product.name}</h3>
                        <p>${formatPeso(product.price)} each</p>
                    </div>
                    <div class="basket-row-price">
                        ${formatPeso(product.price * basket[product.id])}
                        <div class="qty-control">
                            <button
                                data-qty="${product.id}"
                                data-delta="-1"
                                aria-label="Remove one ${product.name}"
                            >−</button>
                            <span>${basket[product.id]}</span>
                            <button
                                data-qty="${product.id}"
                                data-delta="1"
                                aria-label="Add one ${product.name}"
                            >+</button>
                        </div>
                    </div>
                </div>
            `,
        )
        .join("");

    basketList.querySelectorAll("[data-qty]").forEach((button) => {
        button.addEventListener("click", () => {
            const productId = button.dataset.qty;
            basket[productId] += Number(button.dataset.delta);

            if (basket[productId] <= 0) {
                delete basket[productId];
            }

            saveToStorage("littleCrumbBasket", basket);
            renderBasket();
        });
    });
}

function renderAccount() {
    const firstName = account.name.trim().split(" ")[0] || "Your";
    const initial = account.name.trim()[0]?.toUpperCase() || "♡";

    document.querySelector("#top-name").textContent = `${firstName}'s account`;
    document.querySelector("#account-name-heading").textContent = account.name;
    document.querySelector("#account-email-heading").textContent = account.email;
    document.querySelector("#detail-name").textContent = account.name;
    document.querySelector("#detail-email").textContent = account.email;
    document.querySelector("#detail-address").textContent =
        account.address || "Add your address at checkout";
    document.querySelector("#account-avatar").textContent = initial;
    document.querySelector("#order-count").textContent = orders.length;
    document.querySelector(".avatar-mini").textContent = initial;
}

function renderReceipts() {
    const receiptList = document.querySelector("#receipt-list");

    if (orders.length === 0) {
        receiptList.innerHTML = `
            <div class="empty-state receipt-empty">
                <span>🧾</span>
                <h3>Your receipts will show up here.</h3>
                <p>Place your first little order to see it.</p>
                <button class="button button-dark" data-go-menu>Browse the menu →</button>
            </div>
        `;
        receiptList.querySelector("[data-go-menu]").addEventListener("click", () => navigate("menu"));
        return;
    }

    receiptList.innerHTML = orders
        .map(
            (order) => `
                <article class="receipt-card">
                    <div class="receipt-top">
                        <div>
                            <span class="eyebrow">ORDER RECEIPT</span>
                            <h2>${order.orderNumber}</h2>
                        </div>
                        <span class="receipt-date">
                            ${new Date(order.createdAt).toLocaleString()}
                        </span>
                    </div>
                    <div class="receipt-lines">
                        ${order.items
                            .map(
                                (item) => `
                                    <div class="receipt-line">
                                        <span>${item.name} <small>× ${item.quantity}</small></span>
                                        <b>${formatPeso(item.unitPrice * item.quantity)}</b>
                                    </div>
                                `,
                            )
                            .join("")}
                    </div>
                    <div class="receipt-line">
                        <span>Delivery fee</span>
                        <b>${formatPeso(DELIVERY_FEE)}</b>
                    </div>
                    <div class="receipt-line receipt-total">
                        <span>Cash due on delivery</span>
                        <b>${formatPeso(order.total)}</b>
                    </div>
                    <div class="receipt-foot">
                        <span>Deliver to</span>
                        <b>${order.address}</b>
                    </div>
                </article>
            `,
        )
        .join("");
}

function setAuthMode(mode) {
    authMode = mode;
    const isSignUp = mode === "signup";

    document.querySelector("#auth-switch").classList.toggle("is-signup", isSignUp);
    document.querySelectorAll("[data-auth-mode]").forEach((button) => {
        button.classList.toggle("selected", button.dataset.authMode === mode);
    });
    document.querySelector("#login-name-field").classList.toggle("hidden", !isSignUp);
    document.querySelector("#login-name").required = isSignUp;
    document.querySelector("#auth-heading").textContent = isSignUp
        ? "Make an account."
        : "Welcome back.";
    document.querySelector("#auth-description").textContent = isSignUp
        ? "Join our little pie-loving corner."
        : "Log in to pick up where you left off.";
    document.querySelector("#auth-submit").textContent = isSignUp
        ? "Create my account ♡"
        : "Log in ♡";
    document.querySelector("#login-password").autocomplete = isSignUp
        ? "new-password"
        : "current-password";
}

function navigate(page) {
    document.querySelectorAll(".page").forEach((section) => {
        section.classList.toggle("active", section.id === `page-${page}`);
    });
    document.querySelectorAll(".nav-link").forEach((button) => {
        button.classList.toggle("active", button.dataset.page === page);
    });

    const pageTitles = {
        menu: "Our menu",
        checkout: "Your basket",
        receipt: "My receipts",
        account: "My account",
        about: "About our shop",
    };
    document.querySelector("#breadcrumb").textContent = pageTitles[page] || "Little Crumb";

    if (page === "checkout") {
        renderBasket();
        document.querySelector("#delivery-address").value = account.address || "";
        document.querySelector(".checkout-layout").classList.remove("hidden");
    }

    if (page === "receipt") renderReceipts();
    if (page === "account") renderAccount();

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function showToast(message) {
    const toast = document.querySelector("#toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast.timeoutId);
    showToast.timeoutId = setTimeout(() => toast.classList.remove("show"), 2100);
}

async function placeOrder() {
    const basketProducts = products.filter((product) => basket[product.id]);

    if (basketProducts.length === 0) {
        showToast("Add a little pie to your basket first.");
        return;
    }

    const addressInput = document.querySelector("#delivery-address");
    const deliveryAddress = addressInput.value.trim() || account.address;

    if (!deliveryAddress) {
        addressInput.focus();
        showToast("Add a delivery address to continue.");
        return;
    }

    const subtotal = basketProducts.reduce(
        (sum, product) => sum + product.price * basket[product.id],
        0,
    );

    account.address = deliveryAddress;
    saveAccount();

    const orderData = {
        customerName: account.name,
        email: account.email,
        address: deliveryAddress,
        paymentMethod: "Cash",
        items: basketProducts.map((product) => ({
            name: product.name,
            category: product.type,
            quantity: basket[product.id],
            unitPrice: product.price,
        })),
        total: subtotal + DELIVERY_FEE,
    };

    let orderNumber = `LC-${Date.now().toString().slice(-6)}`;

    try {
        const response = await fetch("/api/orders", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(orderData),
        });

        if (response.ok) {
            const result = await response.json();
            orderNumber = result.orderNumber || orderNumber;
        }
    } catch {
        // The browser demo still saves the order if the Java server is not running.
    }

    orders.unshift({
        ...orderData,
        orderNumber,
        createdAt: new Date().toISOString(),
    });
    saveToStorage("littleCrumbOrders", orders);

    basket = {};
    saveToStorage("littleCrumbBasket", basket);
    renderBasket();
    renderAccount();
    navigate("receipt");
    showToast("Your order is placed. Thank you ♡");
}

function openHelp() {
    navigate("about");
    requestAnimationFrame(() => {
        document.querySelector("#contact-shop").scrollIntoView({
            behavior: "smooth",
            block: "center",
        });
    });
}

document.querySelectorAll(".nav-link").forEach((button) => {
    button.addEventListener("click", () => navigate(button.dataset.page));
});

document.querySelectorAll(".category").forEach((button) => {
    button.addEventListener("click", () => {
        activeCategory = button.dataset.category;
        document.querySelectorAll(".category").forEach((categoryButton) => {
            categoryButton.classList.toggle("active", categoryButton === button);
        });
        renderMenu();
    });
});

document.querySelector("#browse-btn").addEventListener("click", () => {
    document.querySelector("#category-row").scrollIntoView({ behavior: "smooth" });
});

document.querySelector("[data-about-menu]").addEventListener("click", () => navigate("menu"));
document.querySelector("#back-menu").addEventListener("click", () => navigate("menu"));
document.querySelector("#place-order").addEventListener("click", placeOrder);
document.querySelector("#help-btn").addEventListener("click", openHelp);
document.querySelector("#profile-pill").addEventListener("click", () => navigate("account"));

document.querySelector("#edit-account").addEventListener("click", () => {
    const form = document.querySelector("#account-edit");
    form.elements.namedItem("name").value = account.name;
    form.elements.namedItem("email").value = account.email;
    form.elements.namedItem("address").value = account.address || "";
    form.elements.namedItem("currentPassword").value = "";
    form.elements.namedItem("newPassword").value = "";
    form.elements.namedItem("confirmPassword").value = "";

    document.querySelector("#account-view").classList.add("hidden");
    form.classList.remove("hidden");
});

document.querySelector("#account-edit").addEventListener("submit", (event) => {
    event.preventDefault();

    const fields = event.currentTarget.elements;
    const currentPassword = fields.namedItem("currentPassword").value;
    const newPassword = fields.namedItem("newPassword").value;
    const confirmPassword = fields.namedItem("confirmPassword").value;
    const nextEmail = fields.namedItem("email").value.trim();

    const emailIsTaken = accounts.some(
        (savedAccount) =>
            savedAccount.email.toLowerCase() === nextEmail.toLowerCase() &&
            savedAccount.email.toLowerCase() !== account.email.toLowerCase(),
    );

    if (emailIsTaken) {
        showToast("That email is already used by another account.");
        return;
    }

    if (newPassword) {
        if (currentPassword !== account.password) {
            showToast("Current password does not match.");
            return;
        }
        if (newPassword.length < 6) {
            showToast("Use at least 6 characters for your new password.");
            return;
        }
        if (newPassword !== confirmPassword) {
            showToast("New passwords do not match.");
            return;
        }
    }

    const previousEmail = account.email;
    account.name = fields.namedItem("name").value.trim();
    account.email = nextEmail;
    account.address = fields.namedItem("address").value.trim();

    if (newPassword) account.password = newPassword;

    saveAccount(previousEmail);
    event.currentTarget.classList.add("hidden");
    document.querySelector("#account-view").classList.remove("hidden");
    renderAccount();
    showToast("Your details are all saved ♡");
});

document.querySelector("#signout").addEventListener("click", () => {
    signedIn = false;
    saveToStorage("littleCrumbSignedIn", false);
    document.querySelector("#login-name").value = "";
    document.querySelector("#login-email").value = "";
    document.querySelector("#login-password").value = "";
    setAuthMode("signin");
    document.querySelector("#login-modal").classList.remove("hidden");
});

document.querySelector("#close-login").addEventListener("click", () => {
    if (signedIn && account.password) {
        document.querySelector("#login-modal").classList.add("hidden");
    } else {
        showToast("Please log in or create an account first.");
    }
});

document.querySelectorAll("[data-auth-mode]").forEach((button) => {
    button.addEventListener("click", () => setAuthMode(button.dataset.authMode));
});

document.querySelector("#login-form").addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.querySelector("#login-name").value.trim();
    const email = document.querySelector("#login-email").value.trim().toLowerCase();
    const password = document.querySelector("#login-password").value;

    if (authMode === "signup") {
        const emailExists = accounts.some(
            (savedAccount) => savedAccount.email.toLowerCase() === email,
        );

        if (emailExists) {
            showToast("That email already has an account. Please log in.");
            setAuthMode("signin");
            return;
        }

        account = { name, email, address: "", password };
        accounts.push(account);
    } else {
        const savedAccount = accounts.find(
            (item) => item.email.toLowerCase() === email,
        );

        if (!savedAccount) {
            showToast("No account found with that email. Please sign up first.");
            return;
        }
        if (savedAccount.password !== password) {
            showToast("That password doesn’t match this account.");
            return;
        }

        account = savedAccount;
    }

    signedIn = true;
    saveToStorage("littleCrumbSignedIn", true);
    saveAccount();
    renderAccount();
    document.querySelector("#login-modal").classList.add("hidden");
    showToast(`Welcome in, ${account.name.split(" ")[0]} ♡`);
});

document.querySelector("#close-product").addEventListener("click", () => {
    document.querySelector("#product-modal").classList.add("hidden");
});

document.querySelector("#product-modal").addEventListener("click", (event) => {
    if (event.target.id === "product-modal") {
        event.currentTarget.classList.add("hidden");
    }
});

document.querySelector("#modal-buy").addEventListener("click", (event) => {
    addToBasket(event.currentTarget.dataset.product);
    document.querySelector("#product-modal").classList.add("hidden");
    showToast("Added to your basket ♡ Keep picking your favorites!");
});

renderMenu();
renderBasket();
renderAccount();
renderReceipts();
setAuthMode("signin");

if (!signedIn || !account.password) {
    document.querySelector("#login-modal").classList.remove("hidden");
}
