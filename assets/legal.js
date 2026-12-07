// Builds the "On this page" table of contents from the policy's section headings.
(function () {
  var toc = document.querySelector('.toc');
  var headings = document.querySelectorAll('.prose h2');
  if (!toc || headings.length < 3) return;

  var title = document.createElement('p');
  title.className = 'toc-title';
  title.textContent = 'On this page';
  var list = document.createElement('ol');
  var links = [];

  headings.forEach(function (h) {
    if (!h.id) {
      h.id = h.textContent.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    }
    var li = document.createElement('li');
    var a = document.createElement('a');
    a.href = '#' + h.id;
    a.textContent = h.textContent;
    li.appendChild(a);
    list.appendChild(li);
    links.push(a);
  });

  toc.appendChild(title);
  toc.appendChild(list);
  toc.closest('.layout').classList.add('has-toc');

  if (!('IntersectionObserver' in window)) return;
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      links.forEach(function (a) {
        a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
      });
    });
  }, { rootMargin: '-90px 0px -70% 0px' });
  headings.forEach(function (h) { observer.observe(h); });
})();
