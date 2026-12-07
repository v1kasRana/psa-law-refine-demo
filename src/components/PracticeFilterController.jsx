import { useEffect } from 'react';

export default function PracticeFilterController() {
  useEffect(() => {
    const buttons = [...document.querySelectorAll('.pa-filter-btn')];
    if (!buttons.length) return;

    const getTargetId = (link) => {
      const url = new URL(link.href, window.location.href);
      return decodeURIComponent(url.hash.slice(1));
    };

    const activate = (id) => {
      buttons.forEach((button) => {
        const hash = new URL(button.href, window.location.href).hash;
        button.classList.toggle('active', hash === `#${id}`);
      });
    };

    const click = (event) => {
      const button = event.currentTarget;
      const target = document.getElementById(getTargetId(button));
      if (!target) return;

      event.preventDefault();
      activate(target.id);
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - 80,
        behavior: 'smooth'
      });
    };

    buttons.forEach((button) => button.addEventListener('click', click));

    const filterBar = document.querySelector('.pa-filter-bar');
    const updateScrollState = () => {
      const filterBarIsPinned =
        filterBar?.getClientRects().length > 0 &&
        filterBar.getBoundingClientRect().top <= 0;
      document.body.classList.toggle(
        'practice-filter-stuck',
        Boolean(filterBarIsPinned)
      );

      const y = window.scrollY + 140;
      const rows = [...document.querySelectorAll('.practice-detail-row[id]')];
      const active = rows.find((element) => {
        const top = element.getBoundingClientRect().top + window.scrollY;
        return y >= top && y <= top + element.offsetHeight;
      });
      if (active) activate(active.id);
    };

    let scrollFrame = null;
    const onScroll = () => {
      if (scrollFrame !== null) return;
      scrollFrame = window.requestAnimationFrame(() => {
        scrollFrame = null;
        updateScrollState();
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      buttons.forEach((button) => button.removeEventListener('click', click));
      window.removeEventListener('scroll', onScroll);
      if (scrollFrame !== null) window.cancelAnimationFrame(scrollFrame);
      document.body.classList.remove('practice-filter-stuck');
    };
  }, []);

  return null;
}
