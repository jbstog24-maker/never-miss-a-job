const $ = (selector) => document.querySelector(selector);
const motion = matchMedia("(prefers-reduced-motion: no-preference)");
function reveal(el) {
  if (motion.matches)
    el.animate(
      [
        { opacity: 0, transform: "translateY(14px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 440, easing: "ease-out" },
    );
}
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) =>
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        reveal(entry.target);
        observer.unobserve(entry.target);
      }
    }),
  );
  document
    .querySelectorAll("section:not(.hero)")
    .forEach((el) => observer.observe(el));
}
function menu(open) {
  $("#links").classList.toggle("open", open);
  $("#menu").setAttribute("aria-expanded", String(open));
}
document.addEventListener("click", (e) =>
  e.target.closest("#expand")
    ? toggleExtra($("#directory").hidden)
    : (toggleExtra(false),
      menu(
        !!e.target.closest("#menu") && !$("#links").classList.contains("open"),
      )),
);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !$("#directory").hidden) {
    toggleExtra(false);
    $("#expand").focus();
    return;
  }
  if (e.key === "Escape" && $("#links").classList.contains("open")) {
    menu(false);
    $("#menu").focus();
  }
});
function paint() {
  const canvas = $("canvas"),
    ctx = canvas.getContext("2d"),
    w = canvas.clientWidth,
    h = canvas.clientHeight,
    d = Math.min(devicePixelRatio, 2);
  canvas.width = w * d;
  canvas.height = h * d;
  ctx.scale(d, w < 850 ? d * 1.4 : d);
  let seed = 123;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 650; i++) {
    ctx.fillStyle = "rgba(159,181,255," + rand() * 0.45 + ")";
    ctx.fillRect(rand() * w, rand() * h, rand() * 1.8, 1.2);
  }
  const grad = ctx.createLinearGradient(0, 0, w, 0);
  ["#00baff", "#007bff", "#014abd", "#008fff", "#34e4ff"].forEach((color, j) =>
    grad.addColorStop(j / 4, color),
  );
  ctx.strokeStyle = grad;
  for (let j = 0; j < 100; j++) {
    ctx.globalAlpha = 0.05 + 0.33 * Math.pow(1 - j / 100, 6);
    ctx.beginPath();
    ctx.moveTo(-5, 465 + j * 2);
    ctx.bezierCurveTo(
      0.25 * w,
      790 - j * 2,
      0.33 * w,
      740 + j * 2,
      0.59 * w,
      462 + j,
    );
    ctx.bezierCurveTo(
      0.82 * w,
      190 + j * 5,
      0.9 * w,
      460 + j * 2,
      w + 10,
      212 + 2.8 * j,
    );
    ctx.stroke();
  }
}
paint();
window.addEventListener("resize", paint);
function chart() {
  const month = $("#period").selectedIndex;
  $("#total").textContent = month ? "86" : "24";
  $("#delta").textContent = month ? "↗ 23%" : "↗ 33%";
  const path = month
    ? "M0 86 Q45 85 65 65 T123 63 T190 44 T260 40 T315 30 T379 28 T445 8"
    : "M0 83 C30 82 38 52 70 58 S110 76 149 48 S200 29 224 43 S270 28 303 22 S345 46 380 28 S413 18 445 8";
  $("#trend").setAttribute("d", path);
  $("#fill").setAttribute("d", path + " V95 H0 Z");
  $("#days").replaceChildren(
    ...(month
      ? ["1", "5", "10", "15", "20", "25", "30"]
      : ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
    ).map((day) =>
      Object.assign(document.createElement("span"), { textContent: day }),
    ),
  );
  reveal($(".graph svg"));
}
if ($("#period")) {
  chart();
  $("#period").onchange = chart;
}
const workflows = [
  [
    "Post an opening",
    "Share a fresh cut and today’s open chair on Instagram.",
    "Book from a DM",
    "Answer a color question and offer two consultation times.",
    "Bring them back",
    "Send a review link, then a trim reminder six weeks later.",
  ],
  [
    "Share a listing",
    "Post a walkthrough and invite questions about the open house.",
    "Arrange a showing",
    "Ask interested buyers for their preferred time and book a tour.",
    "Follow up",
    "Ask for feedback after the tour and offer another viewing.",
  ],
  [
    "Show your route",
    "Post today’s service area and a before-and-after detail.",
    "Quote the job",
    "Collect the vehicle type and ZIP code, then offer a route opening.",
    "Fill a gap",
    "Offer a canceled slot to nearby past clients who opted in.",
  ],
  [
    "Capture the job",
    "Answer a call while you’re on site and collect the problem and address.",
    "Route urgent calls",
    "Transfer urgent requests and offer a visit for routine work.",
    "Check open estimates",
    "Follow up on an unanswered estimate with a scheduling link.",
  ],
  [
    "Share availability",
    "Post a short studio update with afternoon openings.",
    "Confirm a session",
    "Answer questions about session length and reserve a time.",
    "Invite a return",
    "Send a rebooking link at the client’s preferred interval.",
  ],
  [
    "Show your work",
    "Publish a portfolio highlight with a booking link.",
    "Schedule a consult",
    "Collect the event date and offer an available consultation.",
    "Protect the slot",
    "Send a reminder with confirmation and rescheduling options.",
  ],
  [
    "Route new inquiries",
    "Ask what the caller needs and send a summary to the right person on your team.",
    "Book a consultation",
    "Offer an available time on the office calendar and send the client a confirmation.",
    "Keep handoffs clear",
    "Collect after-hours requests and flag which staff member should follow up in the morning.",
  ],
  [
    "Show a recent project",
    "Share a portfolio highlight and invite potential clients to request a quote.",
    "Qualify a project",
    "Ask about scope and deadlines, then offer a discovery call.",
    "Check in on proposals",
    "Follow up on an open proposal and pause when the client replies.",
  ],
];
const pills = [...document.querySelectorAll("#niches button")];
function niche(index) {
  pills.forEach((pill, i) =>
    pill.setAttribute("aria-pressed", String(i === index)),
  );
  $("#workflow").innerHTML = ["Morning", "Midday", "After hours"]
    .map(
      (time, i) =>
        "<div><small>" +
        time +
        "</small><h3>" +
        workflows[index][i * 2] +
        "</h3><p>" +
        workflows[index][i * 2 + 1] +
        "</p></div>",
    )
    .join("");
  reveal($("#workflow"));
}
niche(6);
const businessType = $("#request select");
if (businessType)
  businessType.addEventListener("change", () => {
    const index = businessType.selectedIndex - 1;
    if (index >= 0 && index < pills.length) niche(index);
  });
pills.forEach(
  (pill, i) =>
    (pill.onclick = () => {
      niche(i);
      if (businessType) businessType.selectedIndex = i + 1;
    }),
);
if ($("#request")) {
  const form = $("#request"),
    contact = form.elements.contact;
  contact.oninput = () => contact.setCustomValidity("");
  form.onsubmit = async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(
      [...new FormData(form)].map(([k, v]) => [k, v.trim()]),
    );
    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.contact) &&
      !(
        /^\+?[\d ().-]+$/.test(data.contact) &&
        /^\d{7,15}$/.test(data.contact.replace(/\D/g, ""))
      )
    ) {
      contact.setCustomValidity(
        "Enter an email address or a phone number with area code.",
      );
      contact.reportValidity();
      return;
    }
    const status = $("#status"),
      email = $("#email"),
      button = form.querySelector("button");
    email.hidden = true;
    if (!data.business || !data.profile) {
      status.textContent = "Enter your business name and website or handle.";
      return;
    }
    button.disabled = true;
    status.textContent = "Sending your request…";
    try {
      if (location.protocol === "file:" || window.PREVIEW) throw Error();
      const response = await fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(12000),
      });
      const receipt = await response.json();
      if (!response.ok || !receipt.ok || !receipt.reference) throw Error();
      status.textContent =
        "Request received. We’ll contact you about your free audit. Reference " + receipt.reference;
      form.reset();
    } catch {
      status.textContent =
        "Delivery wasn’t confirmed. Send your details to info@ringceptionai.com using the link below.";
      email.href =
        "mailto:info@ringceptionai.com?subject=Free%20Client%20Growth%20Audit&body=" +
        encodeURIComponent(
          [data.business, data.profile, data.niche, data.contact].join("\n"),
        );
      email.hidden = false;
    } finally {
      button.disabled = false;
    }
  };
}
function toggleExtra(open) {
  $("#directory").hidden = !open;
  $("#expand").setAttribute("aria-expanded", String(open));
}
document.addEventListener("focusin", (event) => {
  if (!event.target.closest(".extra")) toggleExtra(false);
});
const clip = $("video"),
  watch = $("#watch");
if (watch) {
  clip.controls = false;
  watch.addEventListener("click", () => {
    clip.controls = true;
  });
  watch.addEventListener("click", async () => {
    watch.hidden = true;
    try {
      await clip.play();
      clip.focus({ preventScroll: true });
    } catch {
      watch.hidden = true;
      clip.focus();
    }
  });
  clip.addEventListener("play", () => (watch.hidden = true));
  clip.addEventListener("ended", () => {
    watch.hidden = false;
    clip.controls = false;
  });
}
const incoming = new URLSearchParams(location.search);
const personal = incoming.get("for") === "personal";
document.querySelectorAll('a[href*="/signup?"]').forEach((a) => {
  const url = new URL(a.href);
  if (
    personal &&
    (url.searchParams.has("plan") || url.searchParams.has("campaign"))
  )
    url.searchParams.set("for", "personal");
  for (const key of [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    "gclid",
    "fbclid",
  ]) {
    if (incoming.has(key)) url.searchParams.set(key, incoming.get(key));
  }
  a.href = url.href;
});
