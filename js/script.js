const search = document.getElementById('search');
    const cards = [...document.querySelectorAll('.product')];
    const empty = document.getElementById('empty');
    search.addEventListener('input', () => {
      const term = search.value.trim().toLocaleLowerCase('es');
      let shown = 0;
      cards.forEach(card => {
        const match = (card.dataset.name + ' ' + card.innerText).toLocaleLowerCase('es').includes(term);
        card.style.display = match ? '' : 'none';
        if (match) shown++;
      });
      empty.style.display = shown ? 'none' : 'block';
    });
    document.getElementById('year').textContent = new Date().getFullYear();
