(() => {
  let catalog;
  const loadCatalog = () => catalog ||= fetch('assets/boss-portraits.json').then(response => {
    if (!response.ok) throw new Error('No se pudo cargar el catálogo de imágenes');
    return response.json();
  });
  document.querySelectorAll('article .boss').forEach(details => {
    details.addEventListener('toggle', async () => {
      if (!details.open || details.dataset.visualsLoaded) return;
      details.dataset.visualsLoaded = 'true';
      const article = details.closest('article');
      const encounterName = article.dataset.id.split('|')[0];
      const name = encounterName.replace(/\s*\([^)]*\)$/, '').split(' & ')[0];
      const visuals = document.createElement('div');
      visuals.className = 'boss-visuals';
      details.querySelector('.boss-body').prepend(visuals);
      try {
        const portraits = await loadCatalog();
        const portrait = portraits[encounterName] || portraits[name];
        if (portrait) {
          const figure = document.createElement('figure');
          const img = document.createElement('img');
          img.src = portrait.image;
          img.alt = `Imagen de ${portrait.label || name}`;
          img.loading = 'lazy';
          img.decoding = 'async';
          img.addEventListener('error', () => { figure.hidden = true; });
          const caption = document.createElement('figcaption');
          caption.append(document.createTextNode(`${portrait.label || name} · `));
          const source = document.createElement('a');
          source.href = portrait.wiki;
          source.target = '_blank';
          source.rel = 'noopener noreferrer';
          source.textContent = 'Fuente: Fextralife';
          caption.append(source);
          figure.append(img, caption);
          visuals.append(figure);
        }
        if (!visuals.childElementCount) visuals.remove();
      } catch {
        visuals.remove();
        delete details.dataset.visualsLoaded;
      }
    });
  });
})();
