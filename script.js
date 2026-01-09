// HOVER ANIMATION 
const card = document.querySelector('.course-card');

card.addEventListener('mouseenter', () => {
  card.style.transform = 'translateY(-6px)';
  card.style.boxShadow = '16px 20px 0px 2px black';
});

card.addEventListener('mouseleave', () => {
  card.style.transform = 'translateY(0)';
  card.style.boxShadow = '12px 16px 0px 2px black';
});



