const search = document.querySelector('input[type="search"]');
if (search) {
  const topics = [...document.querySelectorAll('.topics details')];
  search.parentElement.hidden = false;
  search.addEventListener('input', () => {
    const words = search.value.toLowerCase().trim().split(/\s+/);
    for (const topic of topics) {
      const text = topic.textContent.toLowerCase();
      topic.hidden = !words.every(word => text.includes(word));
    }
    document.querySelector('#empty').hidden = topics.some(t => !t.hidden);
  });
}
const contents = document.querySelector('.contents details');
if (contents) {
  const compact = matchMedia('(max-width:760px)');
  contents.open = !compact.matches;
  compact.addEventListener('change', () => { contents.open = !compact.matches; });
  const links = [...contents.querySelectorAll('a')];
  const sections = links.map(link => document.querySelector(link.hash));
  contents.addEventListener('click', event => {
    if (compact.matches && event.target.closest('a')) contents.open = false;
  });
  function highlight() {
    const index = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2
      ? links.length - 1 : Math.max(0, sections.findLastIndex(section => section.getBoundingClientRect().top <= 130));
    links.forEach((link, i) => {
      if (i === index) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  addEventListener('scroll', highlight, {passive:true});
  highlight();
}
