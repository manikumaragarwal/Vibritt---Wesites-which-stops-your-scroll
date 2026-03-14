(function () {
  'use strict';
  
  // PAGE TRANSITION LOGIC
  // Append overlay div specifically for transitions
  const transitionOverlay = document.createElement('div');
  transitionOverlay.style.position = 'fixed';
  transitionOverlay.style.top = '0';
  transitionOverlay.style.left = '0';
  transitionOverlay.style.width = '100vw';
  transitionOverlay.style.height = '100vh';
  transitionOverlay.style.background = '#0f0f0e';
  transitionOverlay.style.zIndex = '9999';
  transitionOverlay.style.display = 'flex';
  transitionOverlay.style.alignItems = 'center';
  transitionOverlay.style.justifyContent = 'center';
  transitionOverlay.style.pointerEvents = 'none';
  transitionOverlay.style.opacity = '1'; // start covered
  
  const transitionText = document.createElement('h1');
  transitionText.style.fontFamily = "'Poppins', system-ui, sans-serif";
  transitionText.style.fontSize = "clamp(3rem, 6vw, 8rem)";
  transitionText.style.fontWeight = "600";
  transitionText.style.color = "#ffffff";
  transitionText.style.textTransform = "uppercase";
  transitionText.style.opacity = "0";
  transitionText.style.transform = "translateY(20px)";
  
  transitionOverlay.appendChild(transitionText);
  document.documentElement.appendChild(transitionOverlay);
  
  document.addEventListener('DOMContentLoaded', () => {
    // Reveal page sequence on load
    gsap.to(transitionOverlay, {
      opacity: 0,
      duration: 0.8,
      ease: 'power3.inOut',
      delay: 0.2,
      onComplete: () => {
        transitionOverlay.style.display = 'none';
      }
    });

    // Capture internal links for transition
    document.querySelectorAll('a').forEach(anchor => {
      if(anchor.hostname === window.location.hostname && anchor.getAttribute('href') && !anchor.getAttribute('href').startsWith('#') && !anchor.getAttribute('target')) {
        anchor.addEventListener('click', (e) => {
          e.preventDefault();
          const targetUrl = anchor.href;
          const targetName = anchor.textContent.trim() || targetUrl.split('/').pop().replace('.html', '');
          
          transitionOverlay.style.display = 'flex';
          transitionText.innerText = targetName;
          
          gsap.timeline({
            onComplete: () => {
              window.location.href = targetUrl;
            }
          })
          .to(transitionOverlay, {
            opacity: 1,
            duration: 0.5,
            ease: 'power3.inOut'
          })
          .to(transitionText, {
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: 'power3.out'
          }, "-=0.2")
          .to(transitionText, {
            y: -40,
            opacity: 0,
            duration: 0.4,
            ease: 'power3.in',
            delay: 0.2
          });
        });
      }
    });
  });
})();
