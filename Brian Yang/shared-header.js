(function () {
  const headerTemplate = `
    <style id="global-header-style">
      nav {
        position: sticky;
        top: 0;
        z-index: 99;
        display: flex;
        justify-content: center;
        width: 100%;
        padding-top: clamp(12px, 2vw, 18px);
      }

      .nav-shell {
        width: min(1120px, 94vw);
        background: rgba(255, 255, 255, 0.75);
        border-radius: 999px;
        padding: 14px clamp(20px, 4vw, 32px);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: clamp(18px, 3vw, 28px);
        border: 1px solid rgba(54, 71, 57, 0.12);
        backdrop-filter: blur(16px) saturate(130%);
        box-shadow: 0 24px 48px rgba(20, 30, 24, 0.12);
        position: relative;
      }

      .nav-shell,
      .nav-shell * {
        font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
      }

      .brand {
        display: inline-flex;
        align-items: center;
      }

      .brand-logo {
        height: clamp(56px, 10vw, 86px);
        width: auto;
        filter: drop-shadow(0 6px 16px rgba(20, 30, 24, 0.28));
      }

      .nav-links {
        display: flex;
        align-items: center;
        gap: clamp(14px, 2.4vw, 36px);
        list-style: none;
      }

      .nav-links a {
        font-weight: 600;
        font-size: 0.92rem;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: rgba(18, 28, 20, 0.65);
        position: relative;
        padding-bottom: 6px;
        transition: color 0.2s ease;
        text-decoration: none;
      }

      .nav-links a::after {
        content: "";
        position: absolute;
        left: 0;
        bottom: 0;
        height: 2px;
        width: 100%;
        background: linear-gradient(135deg, #ba9f59, #d6c07b);
        opacity: 0;
        transform: translateY(4px);
        transition: opacity 0.2s ease, transform 0.2s ease;
      }

      .nav-links a:hover,
      .nav-links a:focus-visible {
        color: #364739;
      }

      .nav-links a:hover::after,
      .nav-links a:focus-visible::after {
        opacity: 1;
        transform: translateY(0);
      }

      .menu-toggle {
        display: none;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 10px 14px;
        border-radius: 14px;
        border: 1px solid transparent;
        background: rgba(255, 255, 255, 0.6);
        backdrop-filter: blur(12px);
        box-shadow: 0 12px 24px rgba(20, 30, 24, 0.16);
        cursor: pointer;
        transition: transform 0.2s ease, box-shadow 0.2s ease, border 0.2s ease, background 0.2s ease;
      }

      .menu-toggle:hover,
      .menu-toggle:focus-visible {
        background: rgba(255, 255, 255, 0.82);
        border-color: rgba(54, 71, 57, 0.24);
        transform: translateY(-2px);
        box-shadow: 0 20px 32px rgba(20, 30, 24, 0.22);
      }

      .menu-toggle:focus-visible {
        outline: none;
        border-color: rgba(186, 159, 89, 0.6);
        box-shadow: 0 0 0 3px rgba(186, 159, 89, 0.25);
      }

      .menu-icon {
        position: relative;
        display: inline-flex;
        flex-direction: column;
        justify-content: center;
        gap: 6px;
        width: 24px;
        height: 18px;
      }

      .menu-icon span {
        display: block;
        height: 2px;
        width: 100%;
        background: #364739;
        border-radius: 999px;
        transition: transform 0.25s ease, opacity 0.25s ease, background 0.25s ease;
      }

      .nav-shell.is-open .menu-icon span:nth-child(1) {
        transform: translateY(7px) rotate(45deg);
      }

      .nav-shell.is-open .menu-icon span:nth-child(2) {
        opacity: 0;
      }

      .nav-shell.is-open .menu-icon span:nth-child(3) {
        transform: translateY(-7px) rotate(-45deg);
      }

      .nav-shell.is-open .menu-icon span {
        background: #101612;
      }

      @media (max-width: 900px) {
        .nav-shell {
          flex-wrap: wrap;
          align-items: center;
          gap: 16px;
          padding: 12px clamp(18px, 4vw, 28px);
          width: 100%;
        }

        .menu-toggle {
          display: inline-flex;
        }

        .nav-links {
          position: absolute;
          top: calc(100% + 12px);
          left: 0;
          right: 0;
          z-index: 10;
          display: none;
          flex-direction: column;
          align-items: center;
          gap: 16px;
          padding: 24px clamp(20px, 5vw, 32px);
          border-radius: 24px;
          background: rgba(255, 255, 255, 0.95);
          border: 1px solid rgba(54, 71, 57, 0.16);
          box-shadow: 0 28px 48px rgba(20, 30, 24, 0.18);
        }

        .nav-shell.is-open .nav-links {
          display: flex;
        }

        .nav-links a {
          color: rgba(18, 28, 20, 0.72);
          font-size: 0.96rem;
          letter-spacing: 0.16em;
          text-align: center;
        }
      }

      @media (max-width: 560px) {
        nav {
          padding-top: 12px;
        }

        .nav-shell {
          width: calc(100% - clamp(32px, 12vw, 48px));
          margin: 0 auto;
        }
      }
    </style>
    <nav aria-label="Main navigation">
      <div class="nav-shell">
        <a class="brand" href="home.html" aria-label="Awakening with Brian home">
          <img class="brand-logo" src="https://lh3.googleusercontent.com/SxuWVo_wS5EBhqPwovLs1Iwnv6Zh53N51wARyRnie7dFpOcXk8gM-0pwpeKBpgi8MKaFb6vuIjxy1TkJY7y9uKbrCRIuPzP5VA=w488" alt="Awakening with Brian logo">
        </a>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-navigation">
          <span class="sr-only">Toggle navigation</span>
          <span class="menu-icon" aria-hidden="true">
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>
        <ul class="nav-links" id="primary-navigation">
          <li><a href="home.html">Home</a></li>
          <li><a href="about.html">Who is Brian?</a></li>
          <li><a href="testimonial.html">Testimonials</a></li>
          <li><a href="team.html">Team</a></li>
          <li><a href="contact.html">Contact</a></li>
        </ul>
      </div>
    </nav>
  `;

  const initializeHeader = (nav, context = "") => {
    const navShell = nav.querySelector(".nav-shell");
    const menuToggle = navShell?.querySelector(".menu-toggle");
    const navLinks = navShell?.querySelector(".nav-links");

    if (!navShell || !menuToggle || !navLinks) {
      return;
    }

    menuToggle.addEventListener("click", () => {
      const isOpen = navShell.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (navShell.classList.contains("is-open")) {
          navShell.classList.remove("is-open");
          menuToggle.setAttribute("aria-expanded", "false");
        }
      });
    });

    window.addEventListener("resize", () => {
      if (window.matchMedia("(min-width: 841px)").matches && navShell.classList.contains("is-open")) {
        navShell.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  };

  document.addEventListener("DOMContentLoaded", () => {
    const placeholders = document.querySelectorAll("[data-component='global-header']");
    if (!placeholders.length) {
      return;
    }

    const template = document.createElement("template");
    template.innerHTML = headerTemplate.trim();

    const style = template.content.querySelector("#global-header-style");
    if (style && !document.getElementById("global-header-style")) {
      document.head.appendChild(style.cloneNode(true));
    }

    const nav = template.content.querySelector("nav");
    placeholders.forEach((placeholder) => {
      const navClone = nav.cloneNode(true);
      initializeHeader(navClone, placeholder.dataset.headerContext);
      placeholder.replaceWith(navClone);
    });
  });
})();

