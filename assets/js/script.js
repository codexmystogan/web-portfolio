// START:Lightning Effect roles on Hero Section 
const roles = ["IT Student", "Aspiring Web Developer", "Future Security Researcher", "Hobbyist"];
const roleText = document.querySelector('.role-text');
let index = 0;

function lightningSwitch() {  
  roleText.classList.add('flash');
  setTimeout(() => {
    index = (index + 1) % roles.length;
    roleText.textContent = roles[index];
  }, 150);
  setTimeout(() => {
    roleText.classList.remove('flash');
  }, 350);
}
setInterval(lightningSwitch, 3000);
//  END: Lightning Effect roles on Hero Section

// START: Scroll Animation Observer (Fade In Effect)
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
        entry.target.classList.add('visible');
          
    } else {
        entry.target.classList.remove('visible');
      }
  });
}, {
    threshold: 0.2
  });
  
const elementsToAnimate = document.querySelectorAll('.fade-on-scroll');
elementsToAnimate.forEach(el => observer.observe(el));
// END: Scroll Animation Observer (Fade In Effect)

// START: Tab Navigation for About Section
const navItems = document.querySelectorAll('.nav-item');
const contentSections = document.querySelectorAll('.content-section');
  
navItems.forEach(item => {
  item.addEventListener('click', () => {
      navItems.forEach(i => i.classList.remove('active'));
      contentSections.forEach(sec => sec.classList.remove('active'));

      item.classList.add('active');
      const target = item.getAttribute('data-section');
      document.getElementById(target).classList.add('active');
    });
  });
// END: Tab Navigation for About Section

// START: Education Slider Functionality
const sliderTrack = document.querySelector('.slider-track');
const prevBtn = document.querySelector('.slider-nav.prev');
const nextBtn = document.querySelector('.slider-nav.next');
const dotsContainer = document.querySelector('.slider-dots');
    
const slides = document.querySelectorAll('.education-slide');
let current = 0;
    
  // Clear and create exact number of dots
dotsContainer.innerHTML = '';
slides.forEach((_, index) => {
  const dot = document.createElement('div');
  dot.className = 'dot' + (index === 0 ? ' active' : '');
  dot.addEventListener('click', () => goTo(index));
  dotsContainer.appendChild(dot);
});
    
const dots = dotsContainer.querySelectorAll('.dot');
    
function goTo(index) {
  current = index;
  sliderTrack.style.transform = `translateX(-${current * 100}%)`;
  dots.forEach((dot, i) => dot.classList.toggle('active', i === current));
}
    
nextBtn.addEventListener('click', () => {
  goTo((current + 1) % slides.length);
});

prevBtn.addEventListener('click', () => {
  goTo((current - 1 + slides.length) % slides.length);
});
// END: Education Slider Functionality 

const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');
            
navLinks.forEach(link => {
link.addEventListener('click', function(e) {
e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetSection = document.querySelector(targetId);
                    
    
    targetSection.scrollIntoView({ behavior: 'smooth' });
                    
    setTimeout(() => {
      updateActiveNav();
    }, 1000);
      });
        });

      window.addEventListener('scroll', function() {
        updateActiveNav();
      });
            
  function updateActiveNav() {
      let currentSection = '';
      const scrollPosition = window.scrollY + 100;
                
        sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
                    
          if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
              currentSection = section.getAttribute('id');
          }
          });
                
            // Update active nav link
          navLinks.forEach(link => {
          link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
              }
          });
    }

    updateActiveNav();
    
  
    const musicCard = document.getElementById('musicCard');
    const audio = document.getElementById('maroon5Audio');
  
    musicCard.addEventListener('mouseenter', () => {
      audio.currentTime = 0;
      audio.play();
    });
  
    musicCard.addEventListener('mouseleave', () => {
      audio.pause();
      audio.currentTime = 0;
    });