/* Lilsino Beauty Salon — interactions (no dependencies) */
(function () {
  "use strict";
  var SALON_PHONE_INTL = "250788123456"; // WhatsApp destination: +250 788 123 456

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("siteNav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  /* ---------- Sticky header shadow ---------- */
  var header = document.getElementById("siteHeader");
  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 10);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Scroll-spy (active nav link) ---------- */
  var spyLinks = document.querySelectorAll(".site-nav a[href^='#']");
  var spyMap = {};
  spyLinks.forEach(function (a) { spyMap[a.getAttribute("href").slice(1)] = a; });
  var spySections = ["home", "about", "services", "gallery", "testimonials", "contact"]
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);
  if ("IntersectionObserver" in window && spySections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          spyLinks.forEach(function (a) { a.classList.remove("active"); });
          var link = spyMap[entry.target.id];
          if (link) link.classList.add("active");
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    spySections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { revealObs.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------- Service filter ---------- */
  var filterBtns = document.querySelectorAll(".filter-btn");
  var cards = document.querySelectorAll(".service-card");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var f = btn.getAttribute("data-filter");
      cards.forEach(function (card) {
        var show = f === "all" || card.getAttribute("data-category") === f;
        card.classList.toggle("is-hidden", !show);
        if (show) card.classList.add("visible");
      });
    });
  });

  /* ---------- "Book" on a service card → pre-fill booking form ---------- */
  var serviceSelect = document.getElementById("bkService");
  document.querySelectorAll(".book-service").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var wanted = btn.getAttribute("data-service") || "";
      if (serviceSelect) {
        for (var i = 0; i < serviceSelect.options.length; i++) {
          if (serviceSelect.options[i].text.indexOf(wanted) === 0) {
            serviceSelect.selectedIndex = i;
            break;
          }
        }
      }
      document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
      var nameInput = document.getElementById("bkName");
      if (nameInput) setTimeout(function () { try { nameInput.focus({ preventScroll: true }); } catch (e) {} }, 700);
    });
  });

  /* ---------- Gallery lightbox ---------- */
  var galleryBtns = Array.prototype.slice.call(document.querySelectorAll(".gallery-btn"));
  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  var lbCaption = document.getElementById("lbCaption");
  var lbPrice = document.getElementById("lbPrice");
  var lbIndex = 0, lastFocused = null;

  function openLightbox(i) {
    if (!galleryBtns.length || !lightbox) return;
    lbIndex = (i + galleryBtns.length) % galleryBtns.length;
    var btn = galleryBtns[lbIndex];
    var img = btn.querySelector("img");
    lbImg.src = img ? img.src : "";
    lbImg.alt = img ? img.alt : "";
    lbCaption.textContent = btn.getAttribute("data-caption") || "";
    lbPrice.textContent = btn.getAttribute("data-price") || "";
    lastFocused = document.activeElement;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("lbClose").focus();
  }
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }
  galleryBtns.forEach(function (btn, i) {
    btn.addEventListener("click", function () { openLightbox(i); });
  });
  if (lightbox) {
    document.getElementById("lbClose").addEventListener("click", closeLightbox);
    document.getElementById("lbPrev").addEventListener("click", function () { openLightbox(lbIndex - 1); });
    document.getElementById("lbNext").addEventListener("click", function () { openLightbox(lbIndex + 1); });
    lightbox.addEventListener("click", function (e) { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener("keydown", function (e) {
      if (lightbox.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") openLightbox(lbIndex - 1);
      if (e.key === "ArrowRight") openLightbox(lbIndex + 1);
    });
  }

  /* ---------- Opening hours: live status (Africa/Kigali) ---------- */
  // Mon–Thu 08:00–19:00 · Fri–Sat 08:00–20:00 · Sun 10:00–17:00
  var HOURS = { 0: [10, 17], 1: [8, 19], 2: [8, 19], 3: [8, 19], 4: [8, 19], 5: [8, 20], 6: [8, 20] };
  var DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var openStatus = document.getElementById("openStatus");
  var openDot = document.getElementById("openDot");
  var liveBadge = document.getElementById("liveBadge");
  var todayNote = document.getElementById("todayNote");
  var hoursList = document.getElementById("hoursList");

  function fmtHour(h) {
    if (h === 12) return "12:00 PM";
    if (h === 0) return "12:00 AM";
    return h < 12 ? h + ":00 AM" : (h - 12) + ":00 PM";
  }
  function updateOpenStatus() {
    var now = new Date();
    var parts = {};
    try {
      new Intl.DateTimeFormat("en-US", {
        timeZone: "Africa/Kigali", weekday: "short", hour: "numeric", hourCycle: "h23"
      }).formatToParts(now).forEach(function (p) { parts[p.type] = p.value; });
    } catch (e) { return; }
    var dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    var day = dayMap[parts.weekday];
    var hour = parseInt(parts.hour, 10);
    if (day === undefined || isNaN(hour)) return;
    var range = HOURS[day];
    var isOpen = hour >= range[0] && hour < range[1];

    if (openStatus) {
      openStatus.textContent = isOpen
        ? "Open now · Closes " + fmtHour(range[1])
        : (hour < range[0] ? "Opens today at " + fmtHour(range[0]) : "Closed · Opens " + fmtHour(HOURS[(day + 1) % 7][0]) + " tomorrow");
    }
    if (openDot) openDot.classList.toggle("is-open", isOpen);
    if (liveBadge) {
      liveBadge.textContent = isOpen ? "● Open Now" : "● Closed";
      liveBadge.classList.toggle("is-open", isOpen);
    }
    if (todayNote) {
      todayNote.textContent = "Today is " + DAY_NAMES[day] + ": " + fmtHour(range[0]) + " – " + fmtHour(range[1]) + ".";
    }
    if (hoursList) {
      hoursList.querySelectorAll("li").forEach(function (li) {
        var days = (li.getAttribute("data-days") || "").split(",").map(Number);
        li.classList.toggle("today", days.indexOf(day) !== -1);
      });
    }
  }
  updateOpenStatus();
  setInterval(updateOpenStatus, 60000);

  /* ---------- Booking form → WhatsApp ---------- */
  var form = document.getElementById("bookingForm");
  var formNote = document.getElementById("formNote");
  var dateInput = document.getElementById("bkDate");
  if (dateInput) {
    var today = new Date();
    var iso = today.getFullYear() + "-" +
      String(today.getMonth() + 1).padStart(2, "0") + "-" +
      String(today.getDate()).padStart(2, "0");
    dateInput.min = iso;
    if (!dateInput.value) dateInput.value = iso;
  }
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("bkName").value.trim();
      var phone = document.getElementById("bkPhone").value.trim();
      var service = serviceSelect ? serviceSelect.value : "";
      var date = dateInput ? dateInput.value : "";
      var time = document.getElementById("bkTime").value;
      var notes = document.getElementById("bkNotes").value.trim();

      function fail(msg) {
        formNote.textContent = msg;
        formNote.className = "form-note error";
      }
      if (!name) { fail("Please add your name so we know who is booking."); document.getElementById("bkName").focus(); return; }
      if (!phone) { fail("Please add your phone number."); document.getElementById("bkPhone").focus(); return; }
      if (!service) { fail("Please choose a service."); serviceSelect.focus(); return; }
      if (!date) { fail("Please pick your preferred date."); dateInput.focus(); return; }
      if (!time) { fail("Please pick your preferred time."); document.getElementById("bkTime").focus(); return; }

      var niceDate = date;
      try {
        niceDate = new Date(date + "T00:00:00").toLocaleDateString("en-GB", {
          weekday: "long", day: "numeric", month: "long", year: "numeric"
        });
      } catch (err) {}
      var niceTime = time;
      try {
        var tp = time.split(":");
        var d = new Date(); d.setHours(parseInt(tp[0], 10), parseInt(tp[1], 10));
        niceTime = d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
      } catch (err) {}

      var lines = [
        "Hello Lilsino Beauty Salon! 💄",
        "I'd like to book an appointment:",
        "",
        "👤 Name: " + name,
        "📞 Phone: " + phone,
        "💅 Service: " + service,
        "📅 Date: " + niceDate,
        "🕗 Time: " + niceTime
      ];
      if (notes) lines.push("📝 Notes: " + notes);
      lines.push("", "Please confirm my booking. Thank you!");

      var url = "https://wa.me/" + SALON_PHONE_INTL + "?text=" + encodeURIComponent(lines.join("\n"));
      formNote.textContent = "Opening WhatsApp with your booking for " + service.split(" — ")[0] + " — just press send. ✨";
      formNote.className = "form-note success";
      window.open(url, "_blank", "noopener");
    });
  }
})();
