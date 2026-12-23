/* Structured data for search and answer engines: every PDF on the page as a list of documents.
   Read from the rendered links, so it always matches what visitors see. */
(function () {
  var seen = {}, items = [];
  var links = document.querySelectorAll('.bz-block--pdf-list a[download]');
  Array.prototype.forEach.call(links, function (a) {
    var row = a.closest('li'), title = row && row.querySelector('.pdl__title');
    if (!title || seen[a.href]) return;
    seen[a.href] = true;
    items.push({ '@type': 'ListItem', position: items.length + 1,
      item: { '@type': 'DigitalDocument', name: title.textContent.trim(), url: a.href, encodingFormat: 'application/pdf' } });
  });
  if (!items.length) return;
  var s = document.createElement('script');
  s.type = 'application/ld+json';
  s.text = JSON.stringify({ '@context': 'https://schema.org', '@type': 'ItemList',
    name: 'International truck brochures and spec sheets', numberOfItems: items.length, itemListElement: items });
  document.head.appendChild(s);
})();
