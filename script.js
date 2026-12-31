(function () {
  // Optional EmailJS config (same setup as the reference portfolio).
  // Leave as placeholders to automatically fall back to mailto:.
  const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";
  const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
  const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
  const OWNER_EMAIL = "abhiccb@gmail.com";

  const hasEmailJsConfig =
    typeof window.emailjs !== "undefined" &&
    EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY" &&
    EMAILJS_SERVICE_ID !== "YOUR_SERVICE_ID" &&
    EMAILJS_TEMPLATE_ID !== "YOUR_TEMPLATE_ID";

  if (hasEmailJsConfig) {
    window.emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  }

  // Close mobile menu when any navigation link is clicked
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.querySelectorAll(".site-header nav a");
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (menuToggle && menuToggle.checked) {
        menuToggle.checked = false;
      }
    });
  });

  // Highlight active section in navbar on scroll
  const sections = document.querySelectorAll("main section[id]");
  const updateActiveNav = function () {
    const scrollPos = window.scrollY + 120;
    let currentId = "";
    sections.forEach(function (section) {
      if (scrollPos >= section.offsetTop) {
        currentId = section.id;
      }
    });
    navLinks.forEach(function (link) {
      const target = link.getAttribute("href").replace("#", "");
      link.classList.toggle("active", target === currentId);
    });
  };
  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  // Contact form handling
  const form = document.querySelector(".contact-form");
  const status = document.querySelector(".form-status");

  if (form && status) {
    form.addEventListener("submit", async function (e) {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      if (!name || !email || !message) {
        status.textContent = "Please fill in all fields.";
        status.style.color = "#B91C1C";
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        status.textContent = "Please enter a valid email address.";
        status.style.color = "#B91C1C";
        return;
      }

      const btn = form.querySelector(".btn");
      btn.disabled = true;
      btn.textContent = "Sending...";
      status.style.color = "#2456C4";
      status.textContent = "";

      if (hasEmailJsConfig) {
        try {
          await window.emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
            from_name: name,
            from_email: email,
            message: message,
          });
          status.textContent = "Message sent successfully!";
          form.reset();
        } catch (err) {
          console.error(err);
          status.style.color = "#B91C1C";
          status.textContent = "Failed to send via EmailJS. Please email abhiccb@gmail.com directly.";
        } finally {
          btn.disabled = false;
          btn.textContent = "Send Message";
        }
      } else {
        const subject = encodeURIComponent("Portfolio Inquiry from " + name);
        const body = encodeURIComponent(
          "Name: " + name + "\nEmail: " + email + "\n\nMessage:\n" + message
        );
        window.location.href =
          "mailto:" + OWNER_EMAIL + "?subject=" + subject + "&body=" + body;
        status.textContent = "Opening your email app to send this message to " + OWNER_EMAIL + ".";
        form.reset();
        btn.disabled = false;
        btn.textContent = "Send Message";
      }
    });
  }

  // Student Corner quick-notes modal
  const notesData = {
    html: {
      title: "HTML & Page Structure",
      items: [
        "Use semantic landmarks like <header>, <nav>, <main>, <section>, <article>, and <footer>.",
        "Keep one <h1> per page for your main heading, followed cleanly by <h2> and <h3>.",
        "Always pair form inputs with matching <label for=\"...\"> attributes for accessibility.",
        "Add descriptive alt text to every meaningful image (or aria-hidden=\"true\" for decorative graphics).",
      ],
    },
    css: {
      title: "CSS & Responsive Design",
      items: [
        "Use Flexbox for navbars, centered hero rows, and wrapping card grids.",
        "Limit line length (max-width around 650-720px) for comfortable paragraph reading.",
        "Test layouts around 640px and 768px breakpoints to ensure clean stacking on mobile phones.",
        "Stick to one primary accent color (#2456C4) with alternating light backgrounds (#F4F6FA) for clear visual rhythm.",
      ],
    },
    pm: {
      title: "Teamwork & Project Management",
      items: [
        "Break drives and assignments into small, clear tasks with a named owner and deadline.",
        "Keep communication concise: share what is done, what is next, and any blockers early.",
        "Document decisions so new team members can step in quickly without confusion.",
        "Close the loop after every event or release with a quick reflection on what worked well.",
      ],
    },
  };

  const modal = document.getElementById("note-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalClose = document.getElementById("modal-close");

  const openNoteModal = function (key) {
    const note = notesData[key];
    if (!note || !modal) return;
    modalTitle.textContent = note.title;
    modalBody.innerHTML = "";
    const list = document.createElement("ul");
    note.items.forEach(function (item) {
      const li = document.createElement("li");
      li.textContent = item;
      list.appendChild(li);
    });
    modalBody.appendChild(list);
    modal.hidden = false;
    modalClose.focus();
  };

  const closeNoteModal = function () {
    if (modal) modal.hidden = true;
  };

  document.querySelectorAll(".note-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openNoteModal(btn.getAttribute("data-note"));
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeNoteModal);
  }

  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeNoteModal();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal && !modal.hidden) {
      closeNoteModal();
    }
  });
})();
