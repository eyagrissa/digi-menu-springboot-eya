// Panier
let cart = [];

function addToCart(platId, nom, prix) {
    const existingItem = cart.find(item => item.id === platId);
    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({ id: platId, nom: nom, prix: prix, qty: 1 });
    }
    updateCartUI();
    showToast(`${nom} ajouté au panier!`);
}

function removeFromCart(platId) {
    cart = cart.filter(item => item.id !== platId);
    updateCartUI();
}

function updateCartUI() {
    const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
    document.querySelector('.cart-count').textContent = cartCount;

    const total = cart.reduce((sum, item) => sum + (item.prix * item.qty), 0);
    document.getElementById('cartTotal').textContent = total.toFixed(2) + '€';
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-4 right-4 bg-green-500 text-white px-6 py-4 rounded-lg shadow-lg animate__animated animate__fadeInRight';
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

// Code Promo
function applyPromo() {
    const code = document.getElementById('promoCode').value;
    if (code) {
        fetch(`/api/promo/validate/${code}`)
            .then(r => r.json())
            .then(data => {
                if (data.valid) {
                    showToast(`Code promo appliqué: -${data.discount}%`);
                } else {
                    showToast('Code promo invalide');
                }
            });
    }
}

// Modal Panier
function openCartModal() {
    document.getElementById('cartModal').classList.remove('hidden');
}

function closeCartModal() {
    document.getElementById('cartModal').classList.add('hidden');
}

// Événements globaux
document.addEventListener('DOMContentLoaded', function() {
    updateCartUI();
});