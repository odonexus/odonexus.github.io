// Product clips play only while on screen, with a pause control; everything reads without this file.
const menu = document.querySelector('.global-menu');
if (menu) {
  document.addEventListener('click', (event) => {
    if (!menu.contains(event.target)) menu.open = false;
  });
  menu.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !menu.open) return;
    menu.open = false;
    menu.querySelector('summary').focus();
  });
}

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

const watcher = new IntersectionObserver((entries) => {
  for (const { target: video, isIntersecting } of entries) {
    if (isIntersecting && !video.dataset.held) video.play().catch(() => {});
    else video.pause();
  }
}, { threshold: 0.35 });

for (const video of document.querySelectorAll('video')) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'hold';
  // reduced motion: start held on the poster, the visitor may still play it
  if (still) video.dataset.held = '1';
  const label = () => {
    button.textContent = video.dataset.held ? 'Play' : 'Pause';
    button.setAttribute('aria-label', `${button.textContent} this screen recording`);
  };
  button.addEventListener('click', () => {
    if (video.dataset.held) {
      delete video.dataset.held;
      video.play().catch(() => {});
    } else {
      video.dataset.held = '1';
      video.pause();
    }
    label();
  });
  label();
  video.after(button);
  watcher.observe(video);
}

if (!still) {
  const entrance = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.add('in');
      entrance.unobserve(target);
    }
  }, { rootMargin: '0px 0px -8% 0px' });
  const parts = '.product > *, .categories li, main h2, .job-text > *, .job > figure, .rules li, .proof figure, .addons li, .names, .providers p, .faq details, .contact h2, .mail';
  document.querySelectorAll(parts).forEach((element, index) => {
    if (element.getBoundingClientRect().top < innerHeight) return; // already visible: never hide it
    element.style.transitionDelay = `${(index % 4) * 70}ms`;
    element.classList.add('reveal');
    entrance.observe(element);
  });
}
