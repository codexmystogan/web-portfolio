const roles = ["IT Student", "Aspiring Web Developer", "Future Security Researcher", "Hobbyist"];
const roleText = document.querySelector('.role-text');
let index = 0;

function lightningSwitch() {
  // Add flash animation
  roleText.classList.add('flash');

  // Switch role after a short delay
  setTimeout(() => {
    index = (index + 1) % roles.length;
    roleText.textContent = roles[index];
  }, 150);

  // Remove the flash class after animation
  setTimeout(() => {
    roleText.classList.remove('flash');
  }, 350);
}

setInterval(lightningSwitch, 3000);

  const hamburgerBtn = document.querySelector('.hamburger-btn');
  const mobileNav = document.querySelector('.mobile-nav');
  const navLinks = document.querySelectorAll('.mobile-nav a');
  
  // Toggle mobile menu
  hamburgerBtn.addEventListener('click', function() {
    this.classList.toggle('active');
    mobileNav.classList.toggle('active');
    
    // Toggle body scroll when menu is open
    document.body.style.overflow = this.classList.contains('active') ? 'hidden' : '';
  });
  
  // Close menu when clicking on a link
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      hamburgerBtn.classList.remove('active');
      mobileNav.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
  
  // Close menu when clicking outside
  document.addEventListener('click', function(e) {
    if (!e.target.closest('.main-header') && mobileNav.classList.contains('active')) {
      hamburgerBtn.classList.remove('active');
      mobileNav.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
