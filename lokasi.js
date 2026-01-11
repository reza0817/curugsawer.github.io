const slider = document.getElementById('slider');
const nodes = document.querySelectorAll('.node');
const slides = document.querySelectorAll('.slide');

let currentIndex = 0;
let autoSlideInterval;

/* ================= SLIDE CONTROLLER ================= */
function goToSlide(index) {
  if (index < 0) index = slides.length - 1;
  if (index >= slides.length) index = 0;

  currentIndex = index;

  // geser slider (FIX)
  slider.style.transform = `translateX(-${index * 100}%)`;

  // update node aktif
  nodes.forEach(n => n.classList.remove('active'));
  nodes[index].classList.add('active');
}

/* ================= AUTO SLIDE ================= */
function startAutoSlide() {
  autoSlideInterval = setInterval(() => {
    goToSlide(currentIndex + 1);
  }, 4500);
}

function stopAutoSlide() {
  clearInterval(autoSlideInterval);
}

/* ================= NODE CLICK ================= */
nodes.forEach((node, index) => {
  node.addEventListener('click', () => {
    stopAutoSlide();
    goToSlide(index);
    startAutoSlide();
  });
});

/* ================= ROUTE LINE ================= */
function drawLine() {
  const route = document.querySelector('.route');
  const svg = document.getElementById('routeLine');
  const rect = route.getBoundingClientRect();

  // FIX viewBox
  svg.setAttribute('viewBox', `0 0 ${rect.width} ${rect.height}`);
  svg.innerHTML = '';

  let points = [];
  nodes.forEach(n => {
    const r = n.getBoundingClientRect();
    points.push(
      `${r.left - rect.left + r.width / 2},${r.top - rect.top + r.height / 2}`
    );
  });

  const line = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
  line.setAttribute('points', points.join(' '));
  line.setAttribute('fill', 'none');
  line.setAttribute('stroke', 'rgba(255,255,255,.7)');
  line.setAttribute('stroke-width', '3');
  line.setAttribute('stroke-linecap', 'round');
  line.setAttribute('stroke-linejoin', 'round');

  svg.appendChild(line);
}

/* ================= INIT ================= */
window.addEventListener('load', () => {
  goToSlide(0);
  drawLine();
  startAutoSlide();
});

window.addEventListener('resize', drawLine);
