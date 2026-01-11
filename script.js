const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

const konext = document.querySelector('.konext')
const koprev = document.querySelector('.koprev')
const koslide = document.querySelector('.koslide')

konext.addEventListener('click', () => {
  const items = document.querySelectorAll('.koitem')
  koslide.appendChild(items[0])
})

koprev.addEventListener('click', () => {
  const items = document.querySelectorAll('.koitem')
  koslide.prepend(items[items.length - 1])
})

  const reveals = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right, .reveal-zoom"
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15
    }
  );

  reveals.forEach(el => observer.observe(el));
