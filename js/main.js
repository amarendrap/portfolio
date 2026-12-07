(function () {
  var USER = 'amarendrap';
  var root = document.documentElement;
  var saved = localStorage.getItem('theme');
  if (saved) root.setAttribute('data-theme', saved);

  document.getElementById('theme-toggle').addEventListener('click', function () {
    var dark = root.getAttribute('data-theme') === 'dark' ||
      (!root.getAttribute('data-theme') && matchMedia('(prefers-color-scheme: dark)').matches);
    var next = dark ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });

  var nav = document.getElementById('nav');
  var toggle = document.querySelector('.nav-toggle');
  toggle.addEventListener('click', function () {
    toggle.setAttribute('aria-expanded', nav.classList.toggle('open'));
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
  });

  document.getElementById('year').textContent = new Date().getFullYear();

  var grid = document.getElementById('repo-grid');
  function el(tag, text, cls) {
    var n = document.createElement(tag);
    if (text !== undefined) n.textContent = text;
    if (cls) n.className = cls;
    return n;
  }

  fetch('https://api.github.com/users/' + USER + '/repos?sort=updated&per_page=30')
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (repos) {
      repos = repos.filter(function (r) { return !r.fork && r.name !== USER; });
      grid.textContent = '';
      if (!repos.length) { grid.appendChild(el('p', 'No public projects yet.', 'muted')); return; }
      repos.forEach(function (r) {
        var card = el('article', undefined, 'card');
        var h = el('h3');
        var a = el('a', r.name);
        a.href = r.html_url; a.target = '_blank'; a.rel = 'noopener noreferrer';
        h.appendChild(a);
        card.appendChild(h);
        card.appendChild(el('p', r.description || 'No description provided.'));
        var meta = el('div', undefined, 'meta');
        if (r.language) meta.appendChild(el('span', r.language));
        meta.appendChild(el('span', '\u2605 ' + r.stargazers_count));
        card.appendChild(meta);
        grid.appendChild(card);
      });
    })
    .catch(function () {
      grid.textContent = '';
      var p = el('p', 'Could not load projects. ', 'muted');
      var a = el('a', 'View them on GitHub');
      a.href = 'https://github.com/' + USER;
      p.appendChild(a);
      grid.appendChild(p);
    });
})();
