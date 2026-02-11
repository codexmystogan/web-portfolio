// START: Lightning Effect roles on Hero Section 
// This section cycles through different roles (e.g., IT Student, Aspiring Web Developer) with a flashing effect.
const roles = ["IT Student", "Aspiring Web Developer", "Future Security Researcher", "Hobbyist"];
const roleText = document.querySelector('.role-text');
let index = 0;

function lightningSwitch() {  
  roleText.classList.add('flash'); // Add flash effect
  setTimeout(() => {
    index = (index + 1) % roles.length; // Cycle through roles
    roleText.textContent = roles[index]; // Update role text
  }, 150);
  setTimeout(() => {
    roleText.classList.remove('flash'); // Remove flash effect
  }, 350);
}
setInterval(lightningSwitch, 3000); // Change role every 3 seconds
// END: Lightning Effect roles on Hero Section

// START: Scroll Animation Observer (Fade In Effect)
// This section adds a fade-in effect to elements as they come into view.
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
        entry.target.classList.add('visible'); // Add visible class when in view
    } else {
        entry.target.classList.remove('visible'); // Remove visible class when out of view
      }
  });
}, {
    threshold: 0.4 // Trigger when 20% of the element is visible
  });
  
const elementsToAnimate = document.querySelectorAll('.fade-on-scroll');
elementsToAnimate.forEach(el => observer.observe(el)); // Observe each element
// END: Scroll Animation Observer (Fade In Effect)

// START: Tab Navigation for About Section
// This section handles tab navigation for the About section.
const navItems = document.querySelectorAll('.nav-item');
const contentSections = document.querySelectorAll('.content-section');
  
navItems.forEach(item => {
  item.addEventListener('click', () => {
      navItems.forEach(i => i.classList.remove('active')); // Remove active class from all tabs
      contentSections.forEach(sec => sec.classList.remove('active')); // Hide all sections

      item.classList.add('active'); // Activate clicked tab
      const target = item.getAttribute('data-section'); // Get target section ID
      document.getElementById(target).classList.add('active'); // Show target section
    });
  });
// END: Tab Navigation for About Section

// START: Education Slider Functionality
// This section implements the slider functionality for the Education section.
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
  dot.className = 'dot' + (index === 0 ? ' active' : ''); // Add active class to the first dot
  dot.addEventListener('click', () => goTo(index)); // Navigate to the corresponding slide
  dotsContainer.appendChild(dot);
});
    
const dots = dotsContainer.querySelectorAll('.dot');
    
function goTo(index) {
  current = index; // Update current slide index
  sliderTrack.style.transform = `translateX(-${current * 100}%)`; // Move slider
  dots.forEach((dot, i) => dot.classList.toggle('active', i === current)); // Update active dot
}
    
nextBtn.addEventListener('click', () => {
  goTo((current + 1) % slides.length); // Go to next slide
});

prevBtn.addEventListener('click', () => {
  goTo((current - 1 + slides.length) % slides.length); // Go to previous slide
});
// END: Education Slider Functionality 

// START: Smooth Scrolling for Navigation Links
// This section enables smooth scrolling to sections when navigation links are clicked.
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');
            
navLinks.forEach(link => {
link.addEventListener('click', function(e) {
e.preventDefault(); // Prevent default anchor behavior
    const targetId = this.getAttribute('href'); // Get target section ID
    const targetSection = document.querySelector(targetId); // Find target section
                    
    
    targetSection.scrollIntoView({ behavior: 'smooth' }); // Smooth scroll to section
                    
    setTimeout(() => {
      updateActiveNav(); // Update active navigation link
    }, 1000);
      });
        });

      window.addEventListener('scroll', function() {
        updateActiveNav(); // Update active navigation link on scroll
      });
            
  function updateActiveNav() {
      let currentSection = '';
      const scrollPosition = window.scrollY + 100; // Adjust for header height
                
        sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
                    
          if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
              currentSection = section.getAttribute('id'); // Get current section ID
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

    updateActiveNav(); // Initialize active navigation link
// END: Smooth Scrolling for Navigation Links

// START: Music Card Hover Effect
// This section plays and pauses audio when hovering over the music card.
const musicCard = document.getElementById('musicCard');
const audio = document.getElementById('maroon5Audio');
  
musicCard.addEventListener('mouseenter', () => {
      audio.currentTime = 0; // Reset audio to start
      audio.play(); // Play audio
    });
  
musicCard.addEventListener('mouseleave', () => {
      audio.pause(); // Pause audio
      audio.currentTime = 0; // Reset audio to start
    });
// END: Music Card Hover Effect



  const pdfPreview = document.getElementById('pdfPreview');
  const pdfPreviewFrame = document.getElementById('pdfPreviewFrame');
  const certificationCards = document.querySelectorAll('.certification-card');
  let hoverTimeout;

  certificationCards.forEach(card => {
    card.addEventListener('click', function() {
      clearTimeout(hoverTimeout);
      const pdfUrl = this.getAttribute('data-pdf');
      pdfPreviewFrame.src = pdfUrl + '#view=FitH';
      pdfPreview.classList.add('active');
    });

    card.addEventListener('mouseleave', function() {
      hoverTimeout = setTimeout(() => {
        pdfPreview.classList.remove('active');
      }, 300); // Small delay to prevent flickering
    });
  });

  // Keep preview visible when hovering over it
  pdfPreview.addEventListener('mouseenter', function() {
    clearTimeout(hoverTimeout);
  });

  pdfPreview.addEventListener('mouseleave', function() {
    pdfPreview.classList.remove('active');
  });

  

    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Basic validation
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        if (name && email && message) {
            // Here you would typically send the form data to a server
            // For demo purposes, we'll just show the success modal
            
            // Initialize Bootstrap modal (if not already done)
            const successModal = new bootstrap.Modal(document.getElementById('successModal'));
            successModal.show();
            
            // Reset form
            contactForm.reset();
        } else {
            // You could add error handling here
            alert('Please fill in all required fields.');
        }
    });

