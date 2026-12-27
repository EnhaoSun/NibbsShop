(() => {
  if (customElements.get('nibb-hours')) return;
  const local = new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Budapest',hour:'2-digit',hourCycle:'h23'});
  const hu = document.documentElement.lang.startsWith('hu');
  const phrases = hu ? ['Szundítok','Nyitok','Pakolok','Nasizom','Kiszolgálok','Csomagolok'] :
    ['Nap time','Opening up','Restocking','Snack break','At the till','Packing up'];
  customElements.define('nibb-hours',class extends HTMLElement {
    connectedCallback() {
      const render = () => {
        const hour = Number(local.format(new Date()));
        this.textContent = phrases[hour < 7 || hour >= 21 ? 0 : hour < 9 ? 1 : hour < 12 ? 2 : hour < 14 ? 3 : hour < 18 ? 4 : 5];
      };
      render();
      this.timer = setInterval(render,60000);
    }
    disconnectedCallback() { clearInterval(this.timer); }
  });
})();