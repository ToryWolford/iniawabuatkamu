const container = document.getElementById('love-container');
const particles = 800; // lebih banyak biar full isi
const width = 500;
const height = 500;

// Rumus bentuk hati (matematis)
function heartShape(t) {
  let x = 16 * Math.pow(Math.sin(t), 3);
  let y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
  return [x, y];
}

for (let i = 0; i < particles; i++) {
  const div = document.createElement('div');
  div.classList.add('particle');
  container.appendChild(div);

  // koordinat acak awal
  const startX = Math.random() * width;
  const startY = Math.random() * height;

  // titik love padat
  const t = Math.random() * Math.PI * 2; // parameter t
  const [hx, hy] = heartShape(t);
  const targetX = width / 2 + hx * 15;
  const targetY = height / 2 - hy * 15;

  // animasi
  setTimeout(() => {
    div.style.left = startX + 'px';
    div.style.top = startY + 'px';
    div.style.opacity = 1;

    // gunakan animasi CSS transformasi
    div.animate([
      { left: startX + 'px', top: startY + 'px', opacity: 0 },
      { left: targetX + 'px', top: targetY + 'px', opacity: 1 }
    ], {
      duration: 3000,
      fill: 'forwards',
      easing: 'ease-in-out'
    });
  }, i * 5);
}
