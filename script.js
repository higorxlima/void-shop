(function () {
    const topo = document.querySelector('.topo');
    const menu = document.querySelector('.menu');
  
    if (!topo || !menu) return;
  
    let lastScrollY = window.scrollY;
    let ticking = false;
    let hidden = false;
  
    topo.style.transition = 'transform 0.35s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.80s ease';
    menu.style.transition = 'transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)';
  
    function onScroll() {
      const currentScrollY = window.scrollY;
      const scrollingDown = currentScrollY > lastScrollY;
      const pastThreshold = currentScrollY > 60;
  
      if (scrollingDown && pastThreshold && !hidden) {
        const topoHeight = topo.offsetHeight;
  
        topo.style.transform = `translateY(-${topoHeight}px)`;
        topo.style.opacity = '0';
        topo.style.pointerEvents = 'none';
  
        menu.style.transform = `translateY(-${topoHeight}px)`;
  
        hidden = true;
  
      } else if (!scrollingDown && hidden) {
  
        topo.style.transform = 'translateY(0)';
        topo.style.opacity = '1';
        topo.style.pointerEvents = '';
  
        menu.style.transform = 'translateY(0)';
  
        hidden = false;
      }
  
      lastScrollY = currentScrollY;
      ticking = false;
    }
  
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(onScroll);
        ticking = true;
      }
    }, { passive: true });
  })();
    
  (function () {
    const banner = document.querySelector('.banner');
    if (!banner) return;
  
    const canvas = document.createElement('canvas');
    canvas.style.cssText = `
      position: absolute;
      top: 0; left: 0;
      width: 100%; height: 100%;
      pointer-events: none;
      z-index: 3;
    `;
    banner.appendChild(canvas);
  
    const ctx = canvas.getContext('2d');
  
    function resize() {
      canvas.width = banner.offsetWidth;
      canvas.height = banner.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);
  
    const PARTICLE_COUNT = 90;
    const particles = [];
  
    const colors = [
      'rgba(208, 0, 255, VAL)',
      'rgba(180, 120, 255, VAL)',
      'rgba(140, 80, 220, VAL)',
      'rgba(255, 200, 255, VAL)',
      'rgba(100, 60, 200, VAL)',
      'rgba(220, 170, 255, VAL)',
    ];
  
    function randomBetween(a, b) {
      return a + Math.random() * (b - a);
    }
  
    function createParticle() {
      return {
        x: randomBetween(0, canvas.width),
        y: randomBetween(0, canvas.height),
        radius: randomBetween(1, 3.2),
        alpha: randomBetween(0.15, 0.85),
        alphaDir: Math.random() < 0.5 ? 1 : -1,
        alphaSpeed: randomBetween(0.004, 0.018),
        vx: randomBetween(-0.3, 0.3),
        vy: randomBetween(-0.55, -0.1),
        color: colors[Math.floor(Math.random() * colors.length)],
        glint: Math.random() < 0.15,
      };
    }
  
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push(createParticle());
    }
  
    function drawParticle(p) {
      const colorStr = p.color.replace('VAL', p.alpha.toFixed(2));

      ctx.save();
  
      if (p.glint) {
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 3.5);
        grad.addColorStop(0, colorStr);
        grad.addColorStop(1, 'rgba(208, 0, 255, 0)');
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 3.5, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }
  
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = colorStr;
      ctx.shadowBlur = p.glint ? 10 : 4;
      ctx.shadowColor = colorStr;
      ctx.fill();
  
      ctx.restore();
    }
  
    function update() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
  
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
  
        p.alpha += p.alphaSpeed * p.alphaDir;
        if (p.alpha >= 0.85) { p.alpha = 0.85; p.alphaDir = -1; }
        if (p.alpha <= 0.05) { p.alpha = 0.05; p.alphaDir = 1; }
  
        if (p.y < -10) {
          p.y = canvas.height + 5;
          p.x = randomBetween(0, canvas.width);
        }
        if (p.x < -10) p.x = canvas.width + 5;
        if (p.x > canvas.width + 10) p.x = -5;
  
        drawParticle(p);
      });
  
      requestAnimationFrame(update);
    }
  
    update();
  })();