// Reveal on scroll
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));

  // Animate skill bars
  const skillFills = document.querySelectorAll('.skill-bar-fill');
  const skillIo = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.style.width = e.target.dataset.fill; skillIo.unobserve(e.target); } });
  }, { threshold: 0.4 });
  skillFills.forEach(el => skillIo.observe(el));

  // Custom cursor: dot + ring + trailing directional arrow
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  const arrow = document.getElementById('cursor-arrow');
  let mouseX = window.innerWidth/2, mouseY = window.innerHeight/2;
  let ringX = mouseX, ringY = mouseY;
  let arrowX = mouseX, arrowY = mouseY;
  let arrowAngle = -45;
  const hasFinePointer = window.matchMedia('(hover:hover)').matches;
  let moved = false;

  if(hasFinePointer){
    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX; mouseY = e.clientY;
      dot.style.left = mouseX + 'px'; dot.style.top = mouseY + 'px';
      moved = true;
    });

    function animateRing(){
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.left = ringX + 'px'; ring.style.top = ringY + 'px';
      requestAnimationFrame(animateRing);
    }
    animateRing();

    function animateArrow(){
      const prevX = arrowX, prevY = arrowY;
      arrowX += (mouseX - arrowX) * 0.10;
      arrowY += (mouseY - arrowY) * 0.10;
      const dx = arrowX - prevX, dy = arrowY - prevY;
      if(moved && (Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05)){
        const targetAngle = Math.atan2(dy, dx) * (180/Math.PI) - 25;
        let delta = ((targetAngle - arrowAngle + 540) % 360) - 180;
        arrowAngle += delta * 0.15;
      }
      arrow.style.left = arrowX + 'px'; arrow.style.top = arrowY + 'px';
      arrow.style.transform = `translate(-50%,-50%) rotate(${arrowAngle}deg)`;
      requestAnimationFrame(animateArrow);
    }
    animateArrow();

    document.addEventListener('mouseover', (e) => {
      if(e.target.closest('.hover-target')){ ring.classList.add('active'); arrow.classList.add('hidden'); }
    });
    document.addEventListener('mouseout', (e) => {
      if(e.target.closest('.hover-target')){ ring.classList.remove('active'); arrow.classList.remove('hidden'); }
    });
  } else {
    arrow.style.display = 'none';
  }