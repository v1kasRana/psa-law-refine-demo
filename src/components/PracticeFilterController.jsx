import { useEffect } from 'react';
export default function PracticeFilterController() {
  useEffect(() => {
    const buttons = [...document.querySelectorAll('.pa-filter-btn')];
    if (!buttons.length) return;
    const activate = (id) => buttons.forEach(b => b.classList.toggle('active', b.getAttribute('href') === `#${id}`));
    const click = (event) => {
      const button = event.currentTarget;
      const target = document.querySelector(button.getAttribute('href'));
      if (!target) return;
      event.preventDefault(); activate(target.id);
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
    };
    buttons.forEach(b => b.addEventListener('click', click));
    const onScroll = () => {
      const y = window.scrollY + 140;
      const rows = [...document.querySelectorAll('.practice-detail-row[id]')];
      const active = rows.find(el => y >= el.offsetTop && y <= el.offsetTop + el.offsetHeight);
      if (active) activate(active.id);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { buttons.forEach(b => b.removeEventListener('click', click)); window.removeEventListener('scroll', onScroll); };
  }, []);
  return null;
}
