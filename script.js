// Toggle Chat Box
function toggleChatbox() {
    const chatbox = document.getElementById("chatbox");
    if (chatbox.style.display === "flex") {
        chatbox.style.display = "none";
    } else {
        chatbox.style.display = "flex";
    }
}

// Toggle Mobile Menu
function toggleMenu() {
    const navLinks = document.getElementById("navLinks");
    navLinks.classList.toggle("show");
}

// Optional: Simulate send (no backend)
function sendMessage() {
    const input = document.querySelector('.chatbox-input input');
    const message = input.value.trim();
    if (message !== "") {
        const body = document.querySelector('.chatbox-body');
        const userMessage = document.createElement('div');
        userMessage.className = 'chat-reply';
        userMessage.style.background = "#d1ffd6";
        userMessage.textContent = message;
        body.appendChild(userMessage);
        input.value = "";

        // Simulated response
        setTimeout(() => {
            const botReply = document.createElement('div');
            botReply.className = 'chat-reply';
            botReply.textContent = "Thanks! We will get back to you.";
            body.appendChild(botReply);
            body.scrollTop = body.scrollHeight;
        }, 1000);
    }
}
// Toggle Chat Box
function toggleChatbox() {
    const chatbox = document.getElementById("chatbox");
    if (chatbox.style.display === "flex") {
        chatbox.style.display = "none";
    } else {
        chatbox.style.display = "flex";
    }
}

// Toggle Mobile Menu
function toggleMenu() {
    const navLinks = document.getElementById("navLinks");
    navLinks.classList.toggle("show");
}

// Optional: Simulate send (no backend)
function sendMessage() {
    const input = document.querySelector('.chatbox-input input');
    const message = input.value.trim();
    if (message !== "") {
        const body = document.querySelector('.chatbox-body');
        const userMessage = document.createElement('div');
        userMessage.className = 'chat-reply';
        userMessage.style.background = "#d1ffd6";
        userMessage.textContent = message;
        body.appendChild(userMessage);
        input.value = "";

        // Simulated response
        setTimeout(() => {
            const botReply = document.createElement('div');
            botReply.className = 'chat-reply';
            botReply.textContent = "Thanks! We will get back to you.";
            body.appendChild(botReply);
            body.scrollTop = body.scrollHeight;
        }, 1000);
    }
}

const track = document.querySelector('.slides-track');
const slides = document.querySelectorAll('.slide');
const next = document.querySelector('.next');
const prev = document.querySelector('.prev');

let index = 0;

function updateSlidePosition() {
    track.style.transform = `translateX(-${index * 100}%)`;
}

function nextSlide() {
    index = (index + 1) % slides.length;
    updateSlidePosition();
}

function prevSlideFunc() {
    index = (index - 1 + slides.length) % slides.length;
    updateSlidePosition();
}

next.addEventListener('click', nextSlide);
prev.addEventListener('click', prevSlideFunc);

// Auto-slide every 5 seconds
setInterval(nextSlide, 5000);

  const counters = document.querySelectorAll('.stat-number');
  let started = false;

  function startCounting() {
    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const increment = target / 100;

      let count = 0;

      const updateCount = () => {
        if (count < target) {
          count += increment;
          counter.textContent = Math.floor(count);
          requestAnimationFrame(updateCount);
        } else {
          counter.textContent = target;
        }
      };

      updateCount();
    });
  }

  window.addEventListener('scroll', () => {
    const section = document.querySelector('#why');
    const sectionTop = section.getBoundingClientRect().top;

    if (sectionTop < window.innerHeight && !started) {
      startCounting();
      started = true;
    }
  });

  document.querySelectorAll('.toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-target');
      const panel = document.getElementById(id);
      const isOpen = btn.getAttribute('aria-expanded') === 'true';

      if (!isOpen) {
        panel.style.maxHeight = panel.scrollHeight + 'px';
        btn.setAttribute('aria-expanded', 'true');
        panel.setAttribute('aria-hidden', 'false');
        btn.textContent = 'Less';
      } else {
        panel.style.maxHeight = '0';
        btn.setAttribute('aria-expanded', 'false');
        panel.setAttribute('aria-hidden', 'true');
        btn.textContent = 'More';
      }
    });
  });

