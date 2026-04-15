const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});


// 🔍 SEARCH FUNCTION (ADD BELOW)
const searchInput = document.getElementById('search');

searchInput.addEventListener('keyup', function () {
  const value = searchInput.value.toLowerCase();

  const cards = document.querySelectorAll('.video-card, .music-card');

  cards.forEach(card => {
    const text = card.textContent.toLowerCase();

    if (text.includes(value)) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
});