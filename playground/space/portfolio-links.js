// Portfolio integration only: keep the supplied game in its own document.
// Never accept an arbitrary return URL from a query parameter.
const locale = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'zh';
const publicPrefix = 'https://k-k-ing.github.io/kaixin-technical-art-portfolio/';
function connectLinks(scope) {
  const links = [...(scope.matches?.('a') ? [scope] : []), ...scope.querySelectorAll('a')];
  for (const link of links) {
    if (link.hasAttribute('data-portfolio-return')) {
      link.href = `../../${locale}/index.html#playground`;
      link.textContent = locale === 'en' ? '← Back to portfolio' : '← 返回作品集';
    } else if (link.getAttribute('href')?.startsWith(publicPrefix)) {
      const original = link.getAttribute('href').slice(publicPrefix.length);
      link.href = `../../${original.startsWith('projects/') && locale === 'en' ? 'en/' : ''}${original}`;
    }
  }
}
connectLinks(document);
// Station modules create their source links on demand; preserve their labels.
new MutationObserver(records => {
  for (const record of records) for (const node of record.addedNodes) {
    if (node.nodeType === 1) connectLinks(node);
  }
}).observe(document.getElementById('game'), { childList: true, subtree: true });
