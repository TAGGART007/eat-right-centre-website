(() => {
  "use strict";

  const root = document.documentElement;
  root.classList.add("js");

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Mobile navigation ---------- */
  const header = document.querySelector(".site-header");
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#navigation");
  const desktopQuery = window.matchMedia("(min-width: 851px)");

  function setMenu(open, returnFocus) {
    if (!menuButton || !navigation) return;
    navigation.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    if (!open && returnFocus) menuButton.focus();
  }

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      setMenu(!navigation.classList.contains("open"));
    });

    // Close after choosing a link.
    navigation.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => setMenu(false));
    });

    // Close with Escape (and return focus to the button) or by tapping outside the header.
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && navigation.classList.contains("open")) setMenu(false, true);
    });
    document.addEventListener("click", event => {
      if (navigation.classList.contains("open") && header && !header.contains(event.target)) setMenu(false);
    });

    // Reset when the layout switches back to the desktop navigation.
    const onQueryChange = event => { if (event.matches) setMenu(false); };
    if (desktopQuery.addEventListener) desktopQuery.addEventListener("change", onQueryChange);
    else if (desktopQuery.addListener) desktopQuery.addListener(onQueryChange);
  }

  /* ---------- Footer year ---------- */
  const yearElement = document.querySelector("#year");
  if (yearElement) yearElement.textContent = new Date().getFullYear();

  /* ---------- Scroll reveal ---------- */
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

    revealItems.forEach(item => {
      // After the entrance finishes, hand the transition back to the element's own hover effect.
      item.addEventListener("transitionend", event => {
        if (event.target === item && event.propertyName === "transform") item.classList.add("reveal-done");
      });
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }

  /* ---------- Highlight the current section in the navigation ---------- */
  const navLinks = navigation ? Array.from(navigation.querySelectorAll('a[href^="#"]:not(.button)')) : [];
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  if ("IntersectionObserver" in window && navLinks.length && sections.length) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          if (link.getAttribute("href") === "#" + entry.target.id) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(section => sectionObserver.observe(section));
  }

  /* ---------- Enquiry form ---------- */
  const form = document.querySelector("#enquiry-form");
  if (form) {
    const status = form.querySelector("#enquiry-status");
    const submitButton = form.querySelector('button[type="submit"]');

    const showStatus = (text, kind) => {
      status.textContent = text;
      status.classList.toggle("is-error", kind === "error");
      status.classList.toggle("is-success", kind === "success");
    };

    const requiredFields = Array.from(form.querySelectorAll("[required]"));
    requiredFields.forEach(field => {
      field.addEventListener("input", () => field.removeAttribute("aria-invalid"));
      field.addEventListener("change", () => field.removeAttribute("aria-invalid"));
    });

    const buildPlainText = data => [
      "Name: " + data.get("name"),
      "Email: " + data.get("email"),
      "Phone: " + (data.get("phone") || "-"),
      "Curious about: " + (data.getAll("interests").join(", ") || "-"),
      "Visited before: " + (data.get("visited") || "-"),
      "",
      data.get("message") || ""
    ].join("\n");

    form.addEventListener("submit", async event => {
      event.preventDefault();
      showStatus("", "");

      const invalid = requiredFields.filter(field => !field.checkValidity());
      requiredFields.forEach(field => {
        if (invalid.includes(field)) field.setAttribute("aria-invalid", "true");
        else field.removeAttribute("aria-invalid");
      });
      if (invalid.length) {
        showStatus("Please add your name, a valid email address and tick the agreement box so we can reply.", "error");
        invalid[0].focus();
        return;
      }

      const data = new FormData(form);
      const endpoint = (form.dataset.endpoint || "").trim();

      if (!endpoint) {
        showStatus("Online questions aren't switched on just yet. Please stop by the club and ask our team in person.", "error");
        return;
      }

      if (endpoint.toLowerCase().startsWith("mailto:")) {
        const subject = encodeURIComponent("Website question from " + data.get("name"));
        const body = encodeURIComponent(buildPlainText(data));
        window.location.href = endpoint + "?subject=" + subject + "&body=" + body;
        showStatus("Your email app should now open with your question ready to send.", "success");
        return;
      }

      submitButton.disabled = true;
      showStatus("Sending\u2026", "");
      try {
        const response = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
        if (!response.ok) throw new Error("Request failed");
        form.reset();
        showStatus("Thank you! Your question has been sent.", "success");
      } catch (error) {
        showStatus("Sorry, something went wrong and your message wasn't sent. Please try again, or ask our team in person.", "error");
      } finally {
        submitButton.disabled = false;
      }
    });
  }
})();
