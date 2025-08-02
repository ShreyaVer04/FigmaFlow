  const scrollMap = {
    text1: "DesktopHeader1",
    text2: "DesktopFEATURE2",
    text3: "desktopPricing7",
    text4: "desktopHero3",
    text5: "desktopcontact8"
  };

  Object.keys(scrollMap).forEach(navId => {
    const navElement = document.getElementById(navId);
    if (navElement) {
      navElement.addEventListener("click", () => {
        const targetId = scrollMap[navId];
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
          targetSection.scrollIntoView({ behavior: "smooth" });
        }
      });
    }
  });
  
  const video = document.getElementById("featureVideo");
  const playBtn = document.getElementById("playCircle");

  playBtn.addEventListener("click", () => {
    video.play();
    playBtn.style.display = "none";
  });

  video.addEventListener("ended", () => {
    playBtn.style.display = "flex";
  });


  
  
  window.onload = function () {
    const testimonials = document.querySelectorAll('.testi-items .testimonial');
    const dots = document.querySelectorAll('.master-buttons div');
    let index = 0;

    function showTestimonial(i) {
      testimonials.forEach((item, idx) => {
        item.classList.remove('active');
        dots[idx].style.backgroundColor = '#2091F9'; 
      });

      testimonials[i].classList.add('active');
      dots[i].style.backgroundColor = '#FFFFFF'; 
    }

    showTestimonial(index); 

    setInterval(() => {
      index = (index + 1) % testimonials.length;
      showTestimonial(index);
    }, 4000);
  };
  const form = document.getElementById('contactForm');
const modal = document.getElementById('modal');
const closeBtn = document.querySelector('.close-btn');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  
  modal.style.display = 'block';
  form.reset(); 
});

closeBtn.onclick = () => {
  modal.style.display = 'none';
};

window.onclick = function (e) {
  if (e.target == modal) {
    modal.style.display = 'none';
  }
};