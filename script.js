document.addEventListener('DOMContentLoaded', () => {

  // --- 1. Header Collant (Sticky Header) ---
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
      header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
      header.style.position = 'sticky';
      header.style.top = '0';
      header.style.zIndex = '1000';
    } else {
      header.style.boxShadow = 'none';
    }
  });

  // --- 2. Défilement Fluide pour les ancres ---
  document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80, // Compense la hauteur du header
          behavior: 'smooth'
        });
      }
    });
  });

  // --- 3. Animation d'apparition au défilement (Intersection Observer) ---
  const sections = document.querySelectorAll('section');
  const observerOptions = {
    threshold: 0.1
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  sections.forEach(section => {
    // Style initial pour l'animation
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'all 0.8s ease-out';
    sectionObserver.observe(section);
  });

  // --- 4. Gestion du Formulaire ---
  const form = document.querySelector('form');
  form.addEventListener('submit', (e) => {
    const submitBtn = form.querySelector('input[type="submit"]');
    const originalText = submitBtn.value;
    
    // Simulation d'envoi
    submitBtn.value = "Envoi en cours...";
    submitBtn.style.opacity = "0.7";
    submitBtn.disabled = true;

    // Note : Le formulaire utilisera l'action mailto: par défaut du HTML 
    // On ajoute juste un petit feedback visuel avant l'ouverture du logiciel de mail
    setTimeout(() => {
      alert("Merci ! Votre logiciel de messagerie va s'ouvrir pour finaliser l'envoi.");
      submitBtn.value = originalText;
      submitBtn.style.opacity = "1";
      submitBtn.disabled = false;
    }, 1000);
  });

});
