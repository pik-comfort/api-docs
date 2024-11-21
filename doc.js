'use strict';

const menu = document.querySelector('.menu');
const filter = document.querySelector('#filter');
const links = [...document.querySelectorAll('#toc .item')];
const methods = [...document.querySelectorAll('.operation')];
const chapters = [...document.querySelectorAll('.guide h2')];
const sidebar = document.querySelector('#toc');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  document.body.classList.toggle('expanded', open);
}

function select(id) {
  for (const link of [...links, ...document.querySelectorAll('.extra a')]) {
    if (decodeURIComponent(link.hash.slice(1)) === id) {
      link.setAttribute('aria-current', 'location');
      if (sidebar.contains(link) && sidebar.offsetWidth && !link.hidden && document.activeElement !== filter) {
        const { top, bottom } = link.getBoundingClientRect();
        const bounds = sidebar.getBoundingClientRect();
        if (top < bounds.top || bottom > bounds.bottom) {
          sidebar.scrollTop += top - bounds.top - bounds.height / 3;
        }
      }
    } else {
      link.removeAttribute('aria-current');
    }
  }
}

function openMethod() {
  const method = methods.find(item => item.id === location.hash.slice(1)) || methods[0];
  for (const item of methods) item.hidden = item !== method;
  document.title = method.querySelector('h1').textContent + ' · ПИК-Комфорт';
  select(method.id);
  if (location.hash !== '#content') window.scrollTo(0, 0);
}

function markChapter() {
  const top = document.querySelector('header').offsetHeight + 55;
  const end = scrollY + innerHeight >= document.documentElement.scrollHeight - 5;
  const index = end ? chapters.length - 1 : chapters.findLastIndex(h => h.getBoundingClientRect().top <= top);
  select(chapters[Math.max(0, index)].id);
}

function search() {
  const terms = filter.value.toLowerCase().trim().split(/\s+/);
  for (const link of links) {
    const name = (link.textContent + ' ' + (link.dataset.search || '')).toLowerCase();
    link.hidden = !terms.every(term => name.includes(term));
  }
  for (const section of sidebar.querySelectorAll('section')) section.hidden = !section.querySelector('a:not([hidden])');
  document.querySelector('#empty').hidden = links.some(link => !link.hidden);
}

menu.addEventListener('click', () => setMenu(!document.body.classList.contains('expanded')));
filter.addEventListener('input', search);
filter.addEventListener('keydown', event => {
  if (event.key === 'Enter') links.find(link => !link.hidden)?.click();
});
sidebar.addEventListener('click', event => {
  if (event.target.closest('a')) {
    filter.value = '';
    filter.blur();
    search();
    setMenu(false);
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    if (filter.value) {
      filter.value = '';
      search();
    } else {
      setMenu(false);
      filter.blur();
    }
  }
  if (event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey && event.target !== filter) {
    event.preventDefault();
    if (menu.offsetWidth) setMenu(true);
    sidebar.scrollTop = 0;
    filter.focus();
  }
});
window.matchMedia('(max-width: 760px)').addEventListener('change', () => setMenu(false));
if (methods.length) {
  openMethod();
  window.addEventListener('hashchange', openMethod);
} else {
  markChapter();
  window.addEventListener('scroll', markChapter, { passive: true });
}
document.addEventListener('click', async event => {
  const button = event.target.closest('button.copy');
  if (!button) return;
  const block = button.closest('.snippet, .host, .endpoint').querySelector('code');
  try {
    await navigator.clipboard.writeText(block.textContent);
    button.textContent = 'Скопировано';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(block);
    const selected = window.getSelection();
    selected.removeAllRanges();
    selected.addRange(range);
    button.textContent = 'Текст выделен';
  }
  document.querySelector('#announce').textContent = button.textContent;
  setTimeout(() => { button.textContent = 'Скопировать'; }, 1800);
});
