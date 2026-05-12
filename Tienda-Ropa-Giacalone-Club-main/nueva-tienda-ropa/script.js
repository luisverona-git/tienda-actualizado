const cart = [];
let discountPercent = 0;
let currentCoupon = '';

const guides = {
    poleras: {
        title: 'Guía de poleras',
        description: 'Medidas aproximadas en centímetros para poleras de hombre, ajustadas a la escala que me indicaste y completando XS con una progresión coherente.',
        headers: ['Talla', 'Altura', 'Tórax', 'Brazo'],
        rows: [
            ['XS', '160 - 163 cm', '87 - 89 cm', '64 cm'],
            ['S', '164 - 169 cm', '93 - 95 cm', '65 cm'],
            ['M', '168 - 172 cm', '99 - 101 cm', '66 cm'],
            ['L', '173 - 177 cm', '105 - 107 cm', '67 cm'],
            ['XL', '180 - 182 cm', '111 - 113 cm', '68 cm']
        ]
    },
    pantalones: {
        title: 'Guía de pantalones (W/L)',
        description: 'Medidas aproximadas en centímetros para cintura y largo interior, siguiendo el formato más comercial para tienda online en Chile.',
        headers: ['Talla', 'Cintura', 'Largo interior'],
        rows: [
            ['28/30', '71 - 73 cm', '76 cm'],
            ['30/32', '76 - 78 cm', '81 cm'],
            ['32/34', '81 - 83 cm', '86 cm'],
            ['34/36', '86 - 88 cm', '91 cm'],
            ['36/38', '91 - 93 cm', '96 cm']
        ]
    },
    zapatillas: {
        title: 'Guía de zapatillas hombre (US)',
        description: 'Equivalencias hombre basadas en la guía de referencia que compartiste, mostrando sistema US y centímetros.',
        headers: ['US MEN', 'Centímetros', 'Chile aprox.'],
        rows: [
            ['7', '25 cm', '38.5'],
            ['7.5', '25.5 cm', '39'],
            ['8', '26 cm', '39.5'],
            ['8.5', '26.5 cm', '40'],
            ['9', '27 cm', '40.5'],
            ['9.5', '27.5 cm', '41'],
            ['10', '28 cm', '42'],
            ['10.5', '28.5 cm', '42.5'],
            ['11', '29 cm', '43'],
            ['12', '30 cm', '44']
        ]
    }
};

function selectSize(button) {
    const options = button.parentElement.querySelectorAll('.size-btn');
    options.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
}

function addToCart(button, nombre, precio) {
    const card = button.closest('.product-card');
    const selectedSize = card.querySelector('.size-btn.active');

    if (!selectedSize) {
        alert('Selecciona una talla antes de agregar el producto');
        return;
    }

    cart.push({
        nombre,
        precio,
        talla: selectedSize.textContent
    });

    renderCart();
    document.getElementById('cart-panel').classList.add('open');
}

function renderCart() {
    const cartItems = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartSubtotal = document.getElementById('cart-subtotal');
    const cartDiscount = document.getElementById('cart-discount');
    const cartTotal = document.getElementById('cart-total');

    cartCount.textContent = cart.length;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">No has agregado productos.</p>';
        cartSubtotal.textContent = '0';
        cartDiscount.textContent = '0';
        cartTotal.textContent = '0';
        return;
    }

    let subtotal = 0;
    cartItems.innerHTML = '';

    cart.forEach((item, index) => {
        subtotal += item.precio;
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <div>
                <p>${item.nombre}</p>
                <span>Talla: ${item.talla}</span><br>
                <span>$${item.precio.toLocaleString('es-CL')}</span>
            </div>
            <button onclick="removeFromCart(${index})">Quitar</button>
        `;
        cartItems.appendChild(div);
    });

    const discountAmount = Math.round(subtotal * (discountPercent / 100));
    const total = subtotal - discountAmount;

    cartSubtotal.textContent = subtotal.toLocaleString('es-CL');
    cartDiscount.textContent = discountAmount.toLocaleString('es-CL');
    cartTotal.textContent = total.toLocaleString('es-CL');
}

function removeFromCart(index) {
    cart.splice(index, 1);
    renderCart();
}

function toggleCart() {
    document.getElementById('cart-panel').classList.toggle('open');
}

function applyCoupon() {
    const couponInput = document.getElementById('coupon');
    const couponMessage = document.getElementById('coupon-message');
    const code = couponInput.value.trim().toUpperCase();

    if (cart.length === 0) {
        couponMessage.textContent = 'Agrega productos antes de aplicar un cupón.';
        couponMessage.style.color = '#b4001a';
        return;
    }

    if (code === 'GIACA10') {
        discountPercent = 10;
        currentCoupon = code;
        couponMessage.textContent = 'Cupón aplicado: 10% de descuento.';
        couponMessage.style.color = 'green';
    } else if (code === 'CLUB15') {
        discountPercent = 15;
        currentCoupon = code;
        couponMessage.textContent = 'Cupón aplicado: 15% de descuento.';
        couponMessage.style.color = 'green';
    } else if (code === 'GIAGALONE20') {
        discountPercent = 20;
        currentCoupon = code;
        couponMessage.textContent = 'Cupón aplicado: 20% de descuento.';
        couponMessage.style.color = 'green';
    } else if (code === 'GIAACLONE30') {
        discountPercent = 30;
        currentCoupon = code;
        couponMessage.textContent = 'Cupón aplicado: 30% de descuento.';
        couponMessage.style.color = 'green';
    } else {
        discountPercent = 0;
        currentCoupon = '';
        couponMessage.textContent = 'Cupón no válido.';
        couponMessage.style.color = '#b4001a';
    }

    renderCart();
}

function checkout() {
    if (cart.length === 0) {
        alert('Tu carrito está vacío.');
        return;
    }

    const subtotal = cart.reduce((acc, item) => acc + item.precio, 0);
    const discountAmount = Math.round(subtotal * (discountPercent / 100));
    const total = subtotal - discountAmount;

    let summary = 'Resumen de compra:\\n\\n';
    cart.forEach(item => {
        summary += `- ${item.nombre} | Talla: ${item.talla} | $${item.precio.toLocaleString('es-CL')}\\n`;
    });
    summary += `\\nSubtotal: $${subtotal.toLocaleString('es-CL')}\\n`;
    summary += `Descuento: -$${discountAmount.toLocaleString('es-CL')}\\n`;
    summary += `Total: $${total.toLocaleString('es-CL')}\\n`;
    if (currentCoupon) {
        summary += `Cupón aplicado: ${currentCoupon}\\n`;
    }
    summary += '\\nGracias por comprar en Giacalone Club.';

    alert(summary);
}

function openGuide(type) {
    const modal = document.getElementById('guide-modal');
    const guideTitle = document.getElementById('guide-title');
    const guideContent = document.getElementById('guide-content');
    const guide = guides[type];

    if (!guide) return;

    guideTitle.textContent = guide.title;

    let table = `<p class="guide-description">${guide.description}</p>`;
    table += '<div class="guide-table-wrap"><table class="guide-table"><thead><tr>';
    guide.headers.forEach(header => {
        table += `<th>${header}</th>`;
    });
    table += '</tr></thead><tbody>';

    guide.rows.forEach(row => {
        table += '<tr>';
        row.forEach(cell => {
            table += `<td>${cell}</td>`;
        });
        table += '</tr>';
    });

    table += '</tbody></table></div>';
    guideContent.innerHTML = table;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
}

function closeGuide() {
    const modal = document.getElementById('guide-modal');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
}

document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeGuide();
    }
});