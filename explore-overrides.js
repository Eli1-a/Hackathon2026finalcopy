document.querySelectorAll('.add-product').forEach((button) => {
  const card = button.closest('.product-card');
  const visual = card?.querySelector('.product-visual');
  const link = document.createElement('a');
  link.className = 'text-link explore-product';
  const product = button.dataset.product || 'Entry Door';
  const type = product.includes('Window') ? 'windows' : product.includes('Garage') ? 'garage' : 'entry';
  link.href = `products.html?type=${type}&lang=${document.documentElement.lang || 'en'}`;
  link.rel = 'noopener';
  link.innerHTML = 'Explore <span>→</span>';
  button.replaceWith(link);
  if (visual) { visual.querySelector(':scope > span')?.remove(); visual.appendChild(link); link.classList.add('on-image'); }
});
const homepageExploreStyle = document.createElement('style'); homepageExploreStyle.textContent = '.product-visual>span{display:none}.product-visual{position:relative}.product-visual .explore-product{position:absolute;z-index:3;left:14px;top:14px;margin:0;background:#fff;color:#1b1a17!important;border:0;border-radius:999px;padding:9px 13px;box-shadow:0 3px 10px rgba(0,0,0,.18);width:max-content}.product-visual .explore-product span{display:inline-block;margin-left:5px;transition:transform .22s ease}.product-visual .explore-product:hover{background:var(--gold);transform:translateY(-2px)}.product-visual .explore-product:hover span{transform:translateX(6px)}'; document.head.appendChild(homepageExploreStyle);
