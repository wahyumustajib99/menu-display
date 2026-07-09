
const menuProducts = [
    { id: 1, name: 'Blaster Fries Original', price: 15000, category: 'kentang', img: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=80', desc: 'Kentang goreng renyah bumbu asin gurih klasik.' },
    { id: 2, name: 'Cheese Blaster Fries', price: 18000, category: 'kentang', img: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?w=400&q=80', desc: 'Disiram saus keju lumer melimpah khas Potato Blaster.' },
    { id: 3, name: 'BBQ Spicy Dynamite', price: 17000, category: 'kentang', img: 'https://images.unsplash.com/photo-1630431341973-02e1b662ec35?w=400&q=80', desc: 'Perpaduan saus BBQ asap smokey dan bubuk cabai level petasan.' },
    { id: 4, name: 'Chicken Pop Blaster', price: 20000, category: 'snack', img: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400&q=80', desc: 'Daging ayam pok-pok krispi pelengkap setia kentangmu.' },
    { id: 5, name: 'Sausage Bomb Platter', price: 22000, category: 'snack', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80', desc: 'Kombinasi sosis bakar jumbo potongan besar + kentang wedges.' },
    { id: 6, name: 'Ice Lychee Blast', price: 12000, category: 'minuman', img: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400&q=80', desc: 'Minuman sirup leci segar dingin dengan buah leci asli.' },
    { id: 7, name: 'Choco Lava Milkshake', price: 14000, category: 'minuman', img: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=400&q=80', desc: 'Suku cokelat premium kental dengan toping serutan cokelat.' },
    { id: 8, name: 'Mineral Water Cold', price: 5000, category: 'minuman', img: 'https://images.unsplash.com/photo-1550505095-81378a674395?q=80', desc: 'Air mineral dingin kemasan botol penyegar dahaga.' }
];

let cart = [];
let currentDisplayMode = 'tablet';

function renderMenu(filter = 'all') {
    const grid = document.getElementById('menuGrid');
    grid.innerHTML = '';
    const filteredData = filter === 'all' ? menuProducts : menuProducts.filter(p => p.category === filter);

    filteredData.forEach(product => {
        const isTV = currentDisplayMode === 'tv';
        grid.innerHTML += `
            <div onclick="${!isTV ? `addToCart(${product.id})` : ''}" class="bg-white rounded-2xl overflow-hidden border border-amber-100 shadow-sm hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all duration-200 flex flex-col justify-between ${!isTV ? 'cursor-pointer' : ''}">
                <div>
                    <div class="h-44 w-full bg-slate-200 relative">
                        <img src="${product.img}" alt="${product.name}" class="w-full h-full object-cover">
                        <span class="absolute top-3 right-3 bg-amber-500 text-white font-bold text-sm px-3 py-1 rounded-full shadow-md">
                            Rp ${product.price.toLocaleString('id-ID')}
                        </span>
                    </div>
                    <div class="p-4">
                        <h3 class="font-bold text-base text-slate-800 tracking-tight leading-snug mb-1">${product.name}</h3>
                        <p class="text-xs text-slate-500 line-clamp-2">${product.desc}</p>
                    </div>
                </div>
                ${!isTV ? `
                <div class="px-4 pb-4">
                    <button class="w-full bg-amber-100 hover:bg-amber-500 text-amber-700 hover:text-white font-bold py-2 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer">
                        <i data-lucide="plus" class="w-3.5 h-3.5"></i> Pilih Menu
                    </button>
                </div>
                ` : ''}
            </div>
        `;
    });
    lucide.createIcons();
}

function filterCategory(category) {
    const buttons = document.querySelectorAll('.cat-btn');
    buttons.forEach(btn => btn.classList.remove('bg-amber-600', 'text-white', 'shadow-md'));
    buttons.forEach(btn => btn.classList.add('bg-white', 'text-amber-700', 'shadow-sm'));

    const activeBtn = event.currentTarget;
    activeBtn.classList.remove('bg-white', 'text-amber-700', 'shadow-sm');
    activeBtn.classList.add('bg-amber-600', 'text-white', 'shadow-md');

    renderMenu(category);
}

function addToCart(productId) {
    const product = menuProducts.find(p => p.id === productId);
    const exist = cart.find(item => item.id === productId);
    if (exist) { exist.qty++; } else { cart.push({ ...product, qty: 1 }); }
    updateCartUI();
}

function changeQty(productId, amount) {
    const idx = cart.findIndex(item => item.id === productId);
    if (idx === -1) return;
    cart[idx].qty += amount;
    if (cart[idx].qty <= 0) { cart.splice(idx, 1); }
    updateCartUI();
}

function clearCart() {
    cart = [];
    updateCartUI();
}

function updateCartUI() {
    const list = document.getElementById('cartItemsList');
    const totalText = document.getElementById('cartTotalPrice');
    const badge = document.getElementById('cartCountBadge');
    
    if (cart.length === 0) {
        list.innerHTML = `<div class="text-center py-10">Keranjang kosong.<br>Sentuh menu di sebelah kiri untuk memilih.</div>`;
        totalText.innerText = 'Rp 0';
        badge.innerText = '0 Item';
        return;
    }

    list.innerHTML = '';
    let total = 0;
    let totalQty = 0;

    cart.forEach(item => {
        const subtotal = item.price * item.qty;
        total += subtotal;
        totalQty += item.qty;

        list.innerHTML += `
            <div class="flex items-center justify-between gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                <div class="flex-1">
                    <div class="font-semibold text-slate-800 text-xs">${item.name}</div>
                    <div class="text-xs text-amber-600 font-bold mt-0.5">Rp ${subtotal.toLocaleString('id-ID')}</div>
                </div>
                <div class="flex items-center gap-1.5 bg-white border border-slate-200 rounded-lg p-0.5">
                    <button onclick="changeQty(${item.id}, -1)" class="w-6 h-6 flex items-center justify-center text-slate-500 hover:bg-slate-100 rounded-md cursor-pointer font-bold">-</button>
                    <span class="w-5 text-center text-xs font-bold text-slate-800">${item.qty}</span>
                    <button onclick="changeQty(${item.id}, 1)" class="w-6 h-6 flex items-center justify-center text-slate-500 hover:bg-slate-100 rounded-md cursor-pointer font-bold">+</button>
                </div>
            </div>
        `;
    });

    totalText.innerText = `Rp ${total.toLocaleString('id-ID')}`;
    badge.innerText = `${totalQty} Item`;
}

// FUNGSI BARU: CETAK STRUK PESANAN MANDIRI KIOSK
function printOrderReceipt() {
    if (cart.length === 0) return alert('Pilih menu terlebih dahulu sebelum mencetak struk!');

    const now = new Date();
    const orderNo = 'PB-' + Math.floor(1000 + Math.random() * 9000); // Nomor antrean acak unik
    let total = 0;
    
    // Susun baris produk untuk struk
    let itemRows = '';
    cart.forEach(item => {
        const subtotal = item.price * item.qty;
        total += subtotal;
        itemRows += `
            <div style="display: flex; justify-content: space-between; margin: 3px 0;">
                <span>${item.name} x${item.qty}</span>
                <span>Rp ${subtotal.toLocaleString('id-ID')}</span>
            </div>
        `;
    });

    // Isikan konten ke area print tersembunyi
    const receiptArea = document.getElementById('printReceiptArea');
    receiptArea.innerHTML = `
        <div style="font-weight: bold; font-size: 18px; margin-bottom: 2px;">POTATO BLASTER</div>
        <div style="font-size: 12px; color: #555;">Self-Service Order Ticket</div>
        <div>================================</div>
        <div style="text-align: left; font-size: 13px; margin: 6px 0;">
            No. Antrean : <strong style="font-size: 15px;">${orderNo}</strong><br>
            Waktu       : ${now.toLocaleString('id-ID')}<br>
            Status      : BELUM BAYAR (Bawa ke Kasir)
        </div>
        <div>================================</div>
        <div style="text-align: left; font-size: 13px;">
            ${itemRows}
        </div>
        <div>================================</div>
        <div style="display: flex; justify-content: space-between; font-weight: bold; font-size: 16px; margin-top: 5px;">
            <span>TOTAL:</span>
            <span>Rp ${total.toLocaleString('id-ID')}</span>
        </div>
        <div style="margin-top: 20px; font-weight: bold; font-size: 12px;">
            Silakan bawa struk ini ke meja kasir<br>untuk melakukan pembayaran. Terima kasih!
        </div>
    `;

    // Eksekusi print browser
    window.print();

    // Reset keranjang setelah dicetak agar siap digunakan pembeli berikutnya
    clearCart();
}

function toggleDisplayMode() {
    const layout = document.getElementById('mainContentLayout');
    const cartSec = document.getElementById('cartSection');
    const modeText = document.getElementById('modeText');
    const modeIcon = document.getElementById('modeIcon');
    const grid = document.getElementById('menuGrid');

    if (currentDisplayMode === 'tablet') {
        currentDisplayMode = 'tv';
        modeText.innerText = 'Mode: Layar TV Display';
        modeIcon.setAttribute('data-lucide', 'tv');
        cartSec.style.display = 'none';
        layout.classList.remove('lg:grid-cols-4');
        layout.classList.add('lg:grid-cols-3');
        grid.classList.remove('xl:grid-cols-3');
        grid.classList.add('xl:grid-cols-4');
    } else {
        currentDisplayMode = 'tablet';
        modeText.innerText = 'Mode: Tablet (Kiosk)';
        modeIcon.setAttribute('data-lucide', 'tablet');
        cartSec.style.display = 'flex';
        layout.classList.remove('lg:grid-cols-3');
        layout.classList.add('lg:grid-cols-4');
        grid.classList.remove('xl:grid-cols-4');
        grid.classList.add('xl:grid-cols-3');
    }
    renderMenu('all');
    lucide.createIcons();
}

window.onload = function() {
    renderMenu('all');
};
