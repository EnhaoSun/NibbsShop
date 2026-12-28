(() => {
  const tests = [
    () => true,
    s => /crisp|crunch|ropog|roppan/.test(s),
    s => /chill?i|spicy|wasabi|sichuan|csíp|szecsuán/.test(s),
    s => /sweet|chocolate|strawberry|caramel|honey|édes|csokolád|eper|karamell/.test(s),
    s => /sour|tangy|lime|lemon|savany|fanyar|citrom/.test(s),
    s => /chewy|soft|springy|peelable|rágós|puha|rugany|hámozható/.test(s),
    (_, stock) => stock === 'true'
  ];
  class Taste extends HTMLElement {
    connectedCallback() {
      if (this.bound) return;
      const cards = [...this.closest('#ProductGridContainer, .nibb-backup').querySelectorAll('.nibb-card')];
      const buttons = [...this.querySelectorAll('button')];
      if (!cards.length || !buttons.length) return;
      this.bound = true;
      const rows = cards.map(card => ({
        row: card.closest('li'),
        notes: card.dataset.notes.toLowerCase(), stock: card.dataset.stock
      })).filter(x => x.row);
      const status = this.querySelector('small');
      buttons.forEach((button, index) => {
        const matches = rows.filter(x => tests[index](x.notes, x.stock));
        button.hidden = !matches.length || (index === 6 && matches.length === rows.length);
        button.addEventListener('click', () => {
          rows.forEach(x => { x.row.hidden = !matches.includes(x); });
          buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
          status.textContent = matches.length + ' / ' + rows.length + ' ' + status.dataset.unit;
        });
      });
      this.hidden = buttons.filter(b => !b.hidden).length < 2;
    }
  }
  customElements.define('nibb-taste', Taste);

  class BuyBar extends HTMLElement {
    connectedCallback() {
      const form = document.getElementById(this.dataset.form);
      const primary = form?.querySelector('[type=submit]');
      if (!primary || this.bar || !window.IntersectionObserver) return;
      const info = form.closest('.product__info-container');
      const price = info?.querySelector('[id^="price-"]');
      const notes = info?.querySelector('.wow-food-info details:first-of-type .wow-food-value');
      if (notes?.closest('details').hasAttribute('data-taste') && !info.querySelector('.ns-tastes')) {
        const tags = document.createElement('div');
        tags.className = 'ns-tastes';
        notes.textContent.split(',').forEach(t => {
          const tag = document.createElement('span');
          tag.textContent = t.trim();
          tags.append(tag);
        });
        info.querySelector('.product__title')?.after(tags);
        notes.closest('details').hidden = true;
      }
      const bar = this.bar = document.createElement('div');
      bar.className = 'ns-bar';
      bar.innerHTML = this.innerHTML;
      bar.hidden = true;
      document.body.append(bar);
      const button = bar.querySelector('button');
      const sync = () => {
        button.disabled = primary.disabled || primary.getAttribute('aria-disabled') === 'true';
        button.textContent = primary.querySelector('span')?.textContent.trim() || primary.textContent.trim();
        const value = price?.querySelector('.price--on-sale .price__sale .price-item--sale, .price:not(.price--on-sale) .price__regular .price-item');
        if (value) bar.querySelector('[data-unit]').textContent = value.textContent.trim();
      };
      button.onclick = () => primary.click();
      this.update = new MutationObserver(sync);
      const config = { subtree: true, childList: true, attributes: true, characterData: true };
      this.update.observe(primary, config);
      if (price) this.update.observe(price, config);
      sync();
      this.watch = new IntersectionObserver(([entry]) => {
        bar.hidden = entry.isIntersecting || entry.boundingClientRect.bottom > 0;
      });
      this.watch.observe(primary);
      const error = form.closest('product-form')?.querySelector('[role=alert]');
      if (error) {
        this.errors = new MutationObserver(() => {
          if (!error.hidden && !bar.hidden) error.scrollIntoView({block:'center'});
        });
        this.errors.observe(error, {attributes:true, attributeFilter:['hidden']});
      }
    }
    disconnectedCallback() {
      this.watch?.disconnect();
      this.update?.disconnect();
      this.errors?.disconnect();
      this.bar?.remove();
      this.bar = null;
    }
  }
  customElements.define('nibb-buy-bar', BuyBar);

  document.addEventListener('submit', async event => {
    const form = event.target;
    if (!form.matches('form[data-nibb-pair]') || event.defaultPrevented) return;
    const drawer = document.querySelector('cart-drawer');
    if (!drawer?.getSectionsToRender) return;
    event.preventDefault();
    const button = form.querySelector('button');
    if (button.disabled) return;
    const error = form.querySelector('[role=alert]');
    error.hidden = true;
    button.disabled = true;
    try {
      const items = [...form.querySelectorAll('input[name$="[id]"]')].map(input => ({id:input.value,quantity:1}));
      if (items.length !== 2) throw new Error();
      const response = await fetch(window.Shopify.routes.root + 'cart/add.js', {
        method:'POST', headers:{'Content-Type':'application/json', Accept:'application/json'},
        body:JSON.stringify({items, sections:drawer.getSectionsToRender().map(s => s.id), sections_url:location.pathname})
      });
      const result = await response.json();
      if (!response.ok || result.status) {
        error.textContent = result.description || error.dataset.failure;
        error.hidden = false;
        return;
      }
      if (!result.sections?.['cart-drawer'] || !result.sections['cart-icon-bubble']) {
        location.assign(window.Shopify.routes.root + 'cart');
        return;
      }
      drawer.setActiveElement(button);
      drawer.classList.remove('is-empty');
      drawer.renderContents(result);
      if (typeof publish === 'function') publish(PUB_SUB_EVENTS.cartUpdate, {source:'nibb-duo',cartData:result});
    } catch {
      error.textContent = error.dataset.failure;
      error.hidden = false;
    } finally { button.disabled = false; }
  });
})();

// Same-page links do not unload the header. Release its scroll lock first.
document.addEventListener('click', event => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest('header-drawer .menu-drawer__navigation a[href]');
  if (!link || link.target === '_blank') return;
  const drawer = link.closest('header-drawer');
  const toggle = drawer.querySelector('details.menu-drawer-container[open] > summary');
  if (!toggle || !drawer.closeMenuDrawer) return;
  drawer.closeMenuDrawer(event, toggle);
  toggle.setAttribute('aria-expanded', 'false');
});

// An opaque secondary image is safe only once the browser has pixels to show.
function markSnackImage(image) {
  if (image.matches?.('img.nibb-alt')) image.classList.toggle('is-loaded', image.naturalWidth > 0);
}
document.addEventListener('load', event => markSnackImage(event.target), true);
document.addEventListener('error', event => markSnackImage(event.target), true);
document.querySelectorAll('img.nibb-alt').forEach(markSnackImage);

function closeLanguageMenu(event) {
  const menu = document.querySelector('.nb-language__menu[open]');
  if (!menu || menu.contains(event.target)) return;
  menu.open = false;
}
document.addEventListener('click', closeLanguageMenu);
document.addEventListener('focusin', closeLanguageMenu);
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const menu = event.target.closest('.nb-language__menu[open]');
  if (menu) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});
