// 스크롤 등장 애니메이션 + 프로젝트 카드 기울이기. 라이브러리 없음.
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// 요소에 reveal 표시를 붙이고, 같은 줄 안에서 순서대로 조금씩 늦게 나타나도록 지연 시간을 준다
function stagger(elements, stepMs, perRow = Infinity) {
  [...elements].forEach((el, i) => {
    el.classList.add('reveal');
    el.style.setProperty('--d', (i % perRow) * stepMs + 'ms');
  });
}

stagger(document.querySelectorAll('.intro .avatar, .intro-text > *'), 100);
stagger(document.querySelectorAll('main h2'), 0);
stagger(document.querySelectorAll('.skills dt'), 0);
document.querySelectorAll('.tags.brand').forEach((ul) => stagger(ul.children, 40));
stagger(document.querySelectorAll('.strengths li'), 80, 2);
stagger(document.querySelectorAll('.project'), 0);

const revealed = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  revealed.forEach((el) => io.observe(el));
} else {
  revealed.forEach((el) => el.classList.add('in'));
}

// 마우스가 있는 기기에서만: 커서 위치를 따라 가로로 긴 카드가 살짝(최대 1.5도) 기운다
if (!reduceMotion && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll('.project').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transition = 'transform .1s ease-out';
      card.style.transform = `perspective(1800px) rotateX(${(-y * 3).toFixed(2)}deg) rotateY(${(x * 3).toFixed(2)}deg)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transition = 'transform .5s cubic-bezier(.2, .7, .2, 1)';
      card.style.transform = '';
    });
  });
}
