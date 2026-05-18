// SmartMenu - Application Principale
// ====================================

// État du panier
let cart = [];
// État des favoris persistés
let favorites = JSON.parse(localStorage.getItem('smartmenu_favorites') || '[]');

const PROMO_CODES = {
    'RETRO20': { discount: 0.20, description: '20% de réduction' },
    'FREESHIPPING': { discount: 0, freeShipping: true, description: 'Livraison gratuite' },
    'SUMMER10': { discount: 0.10, description: '10% de réduction' }
};

let appliedPromo = null;

// ==== FONCTIONS PANIER ====

function addToCart(id, name, price) {
    // Forcer l'ID en string pour comparaison cohérente
    const sid = String(id);
    const existingItem = cart.find(item => item.id === sid);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ id: sid, name: name, price: parseFloat(price), quantity: 1 });
    }

    updateCartCount();
    showNotification(`🛒 ${name} ajouté au panier !`, 'success');
}

function addToCartFromButton(btn) {
    const id  = btn.getAttribute('data-id');
    const nom = btn.getAttribute('data-nom');
    const prix = parseFloat(btn.getAttribute('data-prix'));
    addToCart(id, nom, prix);
}

function removeFromCart(id) {
    const sid = String(id);
    cart = cart.filter(item => item.id !== sid);
    updateCartCount();
    updateCartDisplay();
}

function changeQuantity(id, delta) {
    const sid = String(id);
    const item = cart.find(item => item.id === sid);
    if (!item) return;
    item.quantity += delta;
    if (item.quantity <= 0) {
        removeFromCart(sid);
    } else {
        updateCartDisplay();
    }
}

function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.querySelectorAll('.cart-count').forEach(el => el.textContent = count);
}

function openCartModal() {
    const modal = document.getElementById('cartModal');
    if (modal) {
        modal.classList.remove('hidden');
        updateCartDisplay();
    }
}

function closeCartModal() {
    const modal = document.getElementById('cartModal');
    if (modal) modal.classList.add('hidden');
}

function updateCartDisplay() {
    const cartItemsDiv = document.getElementById('cartItems');
    const cartTotalSpan = document.getElementById('cartTotal');
    if (!cartItemsDiv) return;

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = `
            <div class="text-center py-8">
                <div class="text-5xl mb-3">🛒</div>
                <p class="text-gray-400 font-medium">Votre panier est vide</p>
            </div>`;
        if (cartTotalSpan) cartTotalSpan.textContent = '0.00 DT';
        return;
    }

    let html = '';
    let subtotal = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        html += `
            <div class="flex justify-between items-center mb-4 pb-4 border-b border-gray-100">
                <div class="flex-1">
                    <p class="font-bold text-gray-800 text-sm">${item.name}</p>
                    <p class="text-xs text-gray-500 mt-0.5">${item.price.toFixed(2)} DT / unité</p>
                </div>
                <div class="flex items-center gap-2 mx-3">
                    <button onclick="changeQuantity('${item.id}', -1)"
                            class="w-7 h-7 rounded-full bg-gray-100 hover:bg-red-100 hover:text-red-600 text-gray-700 font-bold text-sm flex items-center justify-center transition">−</button>
                    <span class="font-bold text-gray-800 w-5 text-center">${item.quantity}</span>
                    <button onclick="changeQuantity('${item.id}', 1)"
                            class="w-7 h-7 rounded-full bg-gray-100 hover:bg-green-100 hover:text-green-600 text-gray-700 font-bold text-sm flex items-center justify-center transition">+</button>
                </div>
                <div class="text-right flex flex-col items-end gap-1">
                    <p class="font-bold text-red-500 text-sm">${itemTotal.toFixed(2)} DT</p>
                    <button onclick="removeFromCart('${item.id}')"
                            class="text-gray-300 hover:text-red-500 transition text-xs">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            </div>`;
    });

    let total = subtotal;
    if (appliedPromo) {
        const promoData = PROMO_CODES[appliedPromo];
        if (promoData && promoData.discount) {
            const discount = subtotal * promoData.discount;
            total -= discount;
            html += `
                <div class="mb-3 p-3 bg-green-50 rounded-xl border border-green-200 flex justify-between items-center">
                    <span class="text-green-700 text-sm font-bold">✓ ${appliedPromo}</span>
                    <span class="text-green-700 text-sm font-bold">−${discount.toFixed(2)} DT</span>
                </div>`;
        }
    }

    cartItemsDiv.innerHTML = html;
    if (cartTotalSpan) cartTotalSpan.textContent = total.toFixed(2) + ' DT';
}

// ==== FONCTIONS PROMO ====

function applyPromo() {
    const promoInput = document.getElementById('promoCode');
    if (!promoInput) return;
    const code = promoInput.value.toUpperCase().trim();

    if (!code) {
        showNotification('Veuillez entrer un code promo', 'error');
        return;
    }

    if (PROMO_CODES[code]) {
        appliedPromo = code;
        showNotification(`✓ Code appliqué : ${PROMO_CODES[code].description}`, 'success');
        promoInput.value = '';
        updateCartDisplay();
    } else {
        showNotification('❌ Code promo invalide !', 'error');
    }
}

// ==== NOTIFICATIONS TOAST ====

function showNotification(message, type = 'info') {
    // Supprimer les notifications existantes
    document.querySelectorAll('.smartmenu-toast').forEach(el => el.remove());

    const colors = {
        success: 'from-green-500 to-emerald-600',
        error:   'from-red-500 to-rose-600',
        info:    'from-blue-500 to-indigo-600',
        order:   'from-yellow-500 to-orange-500'
    };

    const toast = document.createElement('div');
    toast.className = `smartmenu-toast fixed top-5 right-5 z-[9999] px-6 py-4 rounded-2xl shadow-2xl text-white font-bold text-sm bg-gradient-to-r ${colors[type] || colors.info} flex items-center gap-3`;
    toast.style.cssText = 'animation: slideInToast 0.4s ease; max-width: 360px;';
    toast.innerHTML = `<span class="text-lg">${message}</span>`;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOutToast 0.4s ease forwards';
        setTimeout(() => toast.remove(), 400);
    }, 3500);
}

// Styles d'animation toast (injectés une seule fois)
if (!document.getElementById('smartmenu-toast-styles')) {
    const style = document.createElement('style');
    style.id = 'smartmenu-toast-styles';
    style.textContent = `
        @keyframes slideInToast {
            from { transform: translateX(120%); opacity: 0; }
            to   { transform: translateX(0);    opacity: 1; }
        }
        @keyframes slideOutToast {
            from { transform: translateX(0);    opacity: 1; }
            to   { transform: translateX(120%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

// ==== POPUP COMMANDE VALIDÉE ====

function showOrderSuccessPopup(total) {
    // Supprimer s'il en existe déjà un
    const old = document.getElementById('orderSuccessPopup');
    if (old) old.remove();

    const overlay = document.createElement('div');
    overlay.id = 'orderSuccessPopup';
    overlay.style.cssText = `
        position: fixed; inset: 0; background: rgba(0,0,0,0.6);
        display: flex; align-items: center; justify-content: center;
        z-index: 99999; animation: fadeInOverlay 0.3s ease;
    `;
    overlay.innerHTML = `
        <div style="
            background: white; border-radius: 24px; padding: 48px 40px;
            max-width: 440px; width: 90%; text-align: center;
            box-shadow: 0 30px 80px rgba(0,0,0,0.3);
            animation: popupBounce 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
            position: relative;
        ">
            <!-- Confettis décoratifs -->
            <div style="font-size: 72px; margin-bottom: 16px; display: block;">🎉</div>

            <h2 style="font-size: 26px; font-weight: 900; color: #111827; margin-bottom: 8px; letter-spacing: -0.5px;">
                Commande Confirmée !
            </h2>

            <p style="color: #6b7280; font-size: 15px; margin-bottom: 24px; line-height: 1.6;">
                Votre commande de
                <strong style="color: #c1121f; font-size: 20px;">${total.toFixed(2)} DT</strong>
                a bien été enregistrée.<br>Notre équipe la prépare avec amour ! 🍕
            </p>

            <div style="
                background: linear-gradient(135deg, #fef9c3, #fde68a);
                border-radius: 16px; padding: 16px 20px; margin-bottom: 28px;
                border: 1px solid #fbbf24;
            ">
                <p style="color: #78350f; font-weight: 700; font-size: 14px;">
                    📦 Délai estimé : <strong>15–25 minutes</strong>
                </p>
                <p style="color: #92400e; font-size: 12px; margin-top: 4px;">
                    Merci d'avoir choisi SmartMenu ! Régalez-vous. 😊
                </p>
            </div>

            <button onclick="document.getElementById('orderSuccessPopup').remove()"
                    style="
                        background: linear-gradient(135deg, #c1121f, #9b1515);
                        color: white; font-weight: 800; font-size: 16px;
                        padding: 14px 48px; border-radius: 50px; border: none;
                        cursor: pointer; letter-spacing: 0.5px;
                        box-shadow: 0 6px 20px rgba(193, 18, 31, 0.4);
                        transition: transform 0.2s;
                    "
                    onmouseover="this.style.transform='scale(1.05)'"
                    onmouseout="this.style.transform='scale(1)'">
                Fermer
            </button>
        </div>
    `;

    // Fermer en cliquant sur l'overlay
    overlay.addEventListener('click', e => {
        if (e.target === overlay) overlay.remove();
    });

    document.body.appendChild(overlay);

    // Styles animation
    if (!document.getElementById('popup-anim-styles')) {
        const s = document.createElement('style');
        s.id = 'popup-anim-styles';
        s.textContent = `
            @keyframes fadeInOverlay { from { opacity: 0 } to { opacity: 1 } }
            @keyframes popupBounce {
                0%   { transform: scale(0.6) translateY(40px); opacity: 0; }
                100% { transform: scale(1)   translateY(0);    opacity: 1; }
            }
        `;
        document.head.appendChild(s);
    }
}

// ==== COMMANDE & CHECKOUT ====

function submitOrder() {
    if (cart.length === 0) {
        showNotification('🛒 Votre panier est vide !', 'error');
        return;
    }

    let total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    if (appliedPromo) {
        const promoData = PROMO_CODES[appliedPromo];
        if (promoData && promoData.discount) total -= total * promoData.discount;
    }

    // Fermer le modal du panier
    closeCartModal();

    // Vider le panier
    cart = [];
    appliedPromo = null;
    updateCartCount();

    // Afficher le beau popup
    showOrderSuccessPopup(total);
}

// ==== GESTION DES LIKES (FAVORIS) ====

function toggleLike(btn, id, name, price) {
    const sid = String(id);
    const index = favorites.findIndex(item => item.id === sid);
    const icon = btn.querySelector('i');

    if (index !== -1) {
        // Retirer des favoris
        favorites.splice(index, 1);
        if (icon) {
            icon.className = 'far fa-heart';
            btn.style.color = '';
        }
        showNotification(`${name} retiré des favoris.`, 'info');
    } else {
        // Ajouter aux favoris
        favorites.push({ id: sid, name: name, price: parseFloat(price) });
        if (icon) {
            icon.className = 'fas fa-heart text-red-500';
            btn.style.color = '#ef4444';
        }
        showNotification(`❤️ ${name} ajouté aux favoris !`, 'success');
    }

    localStorage.setItem('smartmenu_favorites', JSON.stringify(favorites));
    updateFavoritesUI();
}

// ==== BANNIÈRE NEWSLETTER ====

function registerNewsletter() {
    const emailInput = document.getElementById('newsletterEmail');
    if (!emailInput) return;

    const email = emailInput.value.trim();
    if (!email || !email.includes('@')) {
        showNotification('📧 Veuillez saisir une adresse email valide !', 'error');
        return;
    }

    showNotification(`📬 Inscription confirmée pour ${email} !`, 'success');
    emailInput.value = '';
}

// ==== EVENTS ====

document.addEventListener('click', function (event) {
    const cartModal = document.getElementById('cartModal');
    if (cartModal && event.target === cartModal) closeCartModal();
});

document.addEventListener('keypress', function (event) {
    if (event.key === 'Enter' && document.getElementById('promoCode') === document.activeElement) {
        applyPromo();
    }
});

// ==== FILTRAGE PAR CATÉGORIE ====

let activeCategory = null;

function filterByCategory(categoryName) {
    const platItems = document.querySelectorAll('.plat-item');
    const categoryCards = document.querySelectorAll('.category-card');

    activeCategory = activeCategory === categoryName ? null : categoryName;

    categoryCards.forEach(card => {
        if (activeCategory === card.getAttribute('data-category-name')) {
            card.style.borderColor = 'var(--accent)';
            card.classList.add('bg-yellow-50');
        } else {
            card.style.borderColor = 'var(--primary)';
            card.classList.remove('bg-yellow-50');
        }
    });

    platItems.forEach(item => {
        const itemCat = item.getAttribute('data-category');
        item.style.display = (!activeCategory || itemCat === activeCategory) ? 'block' : 'none';
    });

    const menuEl = document.getElementById('menu');
    if (menuEl) menuEl.scrollIntoView({ behavior: 'smooth' });
}

// ==== PROFIL UTILISATEUR ====

function openProfileModal() {
    fetch('/api/profile')
        .then(r => { if (!r.ok) throw new Error(); return r.json(); })
        .then(data => {
            const usernameEl = document.getElementById('profileUsername');
            const emailEl = document.getElementById('profileEmail');
            const rolesEl = document.getElementById('profileRoles');
            const rolesListEl = document.getElementById('profileRolesList');
            const modal = document.getElementById('profileModal');

            if (usernameEl) usernameEl.textContent = data.username;
            if (emailEl) emailEl.textContent = data.email;
            const cleanRoles = (data.roles || []).map(r => r.replace('ROLE_', ''));
            if (rolesEl) rolesEl.textContent = cleanRoles.join(', ');
            if (rolesListEl) rolesListEl.textContent = cleanRoles.join(', ');
            if (modal) modal.classList.remove('hidden');
        })
        .catch(() => showNotification('Impossible de charger le profil', 'error'));
}

function closeProfileModal() {
    const modal = document.getElementById('profileModal');
    if (modal) modal.classList.add('hidden');
}

// ==== GESTION MODAL FAVORIS ====

function openFavoritesModal() {
    const modal = document.getElementById('favoritesModal');
    if (modal) {
        modal.classList.remove('hidden');
        updateFavoritesUI();
    }
}

function closeFavoritesModal() {
    const modal = document.getElementById('favoritesModal');
    if (modal) modal.classList.add('hidden');
}

function updateFavoritesUI() {
    const count = favorites.length;
    document.querySelectorAll('.favorites-count').forEach(el => el.textContent = count);

    const favoritesItemsDiv = document.getElementById('favoritesItems');
    if (!favoritesItemsDiv) return;

    if (favorites.length === 0) {
        favoritesItemsDiv.innerHTML = `
            <div class="text-center py-8">
                <div class="text-5xl mb-3">❤️</div>
                <p class="text-gray-400 font-medium">Aucun plat dans vos favoris</p>
            </div>`;
        return;
    }

    let html = '';
    favorites.forEach(item => {
        html += `
            <div class="flex justify-between items-center mb-4 pb-4 border-b border-gray-100 animate__animated animate__fadeIn">
                <div class="flex-1">
                    <p class="font-bold text-gray-800 text-sm">${item.name}</p>
                    <p class="text-xs text-red-500 font-bold mt-0.5">${item.price.toFixed(2)} DT</p>
                </div>
                <div class="flex items-center gap-3">
                    <button onclick="addToCart('${item.id}', '${item.name.replace(/'/g, "\\'")}', ${item.price}); closeFavoritesModal();"
                            class="bg-red-500 hover:bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition flex items-center gap-1 shadow-sm">
                        <i class="fas fa-shopping-cart"></i> Ajouter
                    </button>
                    <button onclick="removeFavoriteDirectly('${item.id}')"
                            class="text-gray-300 hover:text-red-500 transition p-1">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            </div>`;
    });
    favoritesItemsDiv.innerHTML = html;
}

function removeFavoriteDirectly(id) {
    const sid = String(id);
    favorites = favorites.filter(item => item.id !== sid);
    localStorage.setItem('smartmenu_favorites', JSON.stringify(favorites));

    // Mettre à jour le bouton cœur sur la page
    document.querySelectorAll('[onclick^="toggleLike"]').forEach(btn => {
        if (btn.getAttribute('data-id') === sid) {
            const icon = btn.querySelector('i');
            if (icon) {
                icon.className = 'far fa-heart';
                btn.style.color = '';
            }
        }
    });

    updateFavoritesUI();
    showNotification('Plat retiré des favoris.', 'info');
}

function initializeFavorites() {
    document.querySelectorAll('[onclick^="toggleLike"]').forEach(btn => {
        const id = btn.getAttribute('data-id');
        if (id) {
            const sid = String(id);
            const isLiked = favorites.some(item => item.id === sid);
            const icon = btn.querySelector('i');
            if (icon) {
                if (isLiked) {
                    icon.className = 'fas fa-heart text-red-500';
                    btn.style.color = '#ef4444';
                } else {
                    icon.className = 'far fa-heart';
                    btn.style.color = '';
                }
            }
        }
    });
    updateFavoritesUI();
}

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', () => {
    initializeFavorites();
    
    // Fermeture du modal favoris en cliquant en dehors
    document.addEventListener('click', function (event) {
        const favoritesModal = document.getElementById('favoritesModal');
        if (favoritesModal && event.target === favoritesModal) closeFavoritesModal();
    });
});

console.log('🍔 SmartMenu — Application prête !');
