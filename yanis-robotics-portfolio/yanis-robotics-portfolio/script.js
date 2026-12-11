document.getElementById('year').textContent = new Date().getFullYear();
const revealTargets = document.querySelectorAll('.timeline-item, .project-card, .experience-row, .skill-block, .feature-project');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((el) => { el.classList.add('reveal'); observer.observe(el); });
}
