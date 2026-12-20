(() => {
  const quoteSection = document.querySelector('#estimate');
  if (!quoteSection) return;
  const readCart = () => { try { return JSON.parse(localStorage.getItem('88-cart') || '[]'); } catch { return []; } };
  const writeCart = (cart) => localStorage.setItem('88-cart', JSON.stringify(cart));
  const cart = readCart();
  quoteSection.className = 'order-section reveal';
  quoteSection.innerHTML = `<p class="eyebrow gold">READY TO PLAN YOUR PROJECT?</p><h2>Complete your order.</h2><p class="order-lead">Review the products you added to your cart, adjust quantities, and send us your details for a tailored estimate.</p><div class="order-layout"><div class="order-products"><h3>Your cart</h3><div id="cartProducts"></div></div><div class="order-summary"><h3>Your order</h3><div id="orderSummaryItems"><p class="empty">Your cart is empty.</p></div><div class="order-total"><span>Estimated total</span><strong id="orderTotal">$0</strong></div><form class="order-form" id="orderForm"><input required placeholder="Your name" aria-label="Your name"><input required type="email" placeholder="Email address" aria-label="Email address"><input placeholder="Phone number" aria-label="Phone number"><textarea placeholder="Notes" aria-label="Notes"></textarea><button class="button" type="submit">Submit order <span>↗</span></button><div class="order-success" id="orderSuccess">Thanks! Your order is ready for our team to review.</div></form></div></div>`;
  const products = quoteSection.querySelector('#cartProducts');
  const summary = quoteSection.querySelector('#orderSummaryItems');
  const total = quoteSection.querySelector('#orderTotal');
  const update = () => {
    const selected = [...products.querySelectorAll('[data-index]:checked')];
    if (!selected.length) { summary.innerHTML = '<p class="empty">Select a product to begin.</p>'; total.textContent = '$0'; return; }
    let sum = 0;
    summary.innerHTML = selected.map((check) => { const index = Number(check.dataset.index); const input = products.querySelector(`[data-quantity="${index}"]`); const quantity = Math.max(1, Number(input.value) || 1); input.value = quantity; cart[index].quantity = quantity; const line = Number(cart[index].price) * quantity; sum += line; return `<p class="order-summary-line"><span>${cart[index].name} × ${quantity}</span><strong>$${line.toLocaleString()}</strong></p>`; }).join('');
    total.textContent = '$' + sum.toLocaleString();
    writeCart(cart);
  };
  const render = () => {
    if (!cart.length) { products.innerHTML = '<p class="empty">Your cart is empty. <a href="products.html">Browse products</a></p>'; summary.innerHTML = '<p class="empty">Add a product to begin.</p>'; total.textContent = '$0'; return; }
    products.innerHTML = cart.map((item, index) => `<label class="order-option"><input type="checkbox" data-index="${index}" checked><span class="order-option-info"><strong>${item.name}</strong><small>${item.configuration ? `${item.configuration.material}, ${item.configuration.colour}, ${item.configuration.style}` : 'Product configuration'}</small></span><span class="order-option-price">$${Number(item.price).toLocaleString()}</span><input class="quantity" type="number" min="1" value="${Math.max(1, Number(item.quantity) || 1)}" data-quantity="${index}" aria-label="${item.name} quantity"></label>`).join('');
    products.querySelectorAll('[data-index]').forEach((check) => check.addEventListener('change', update));
    products.querySelectorAll('[data-quantity]').forEach((input) => input.addEventListener('input', update));
    update();
  };
  quoteSection.querySelector('#orderForm').addEventListener('submit', (event) => { event.preventDefault(); const selected = [...products.querySelectorAll('[data-index]:checked')].map((check) => cart[Number(check.dataset.index)]); const totalValue = selected.reduce((sum, item) => sum + Number(item.price) * (Number(item.quantity) || 1), 0); const history = (() => { try { return JSON.parse(localStorage.getItem('88-order-history') || '[]'); } catch { return []; } })(); history.unshift({ date: new Date().toLocaleDateString(), items: selected, total: totalValue }); localStorage.setItem('88-order-history', JSON.stringify(history)); quoteSection.querySelector('#orderSuccess').classList.add('show'); });
  render();
})();
