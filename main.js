// 스크롤 등장 애니메이션. 라이브러리 없음.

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
