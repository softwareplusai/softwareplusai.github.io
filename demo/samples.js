(function () {
  var grid = document.getElementById("sample-grid");
  if (!grid) return;
  var base = grid.getAttribute("data-base") || "";
  var samples = [
    {
      slug: "halden",
      kind: "Company website",
      title: "Halden & Co.",
      subtitle: "A studio site with work, services, and a way to write in.",
      summary: "Home, services, about, and a contact form. The usual first website a firm asks for.",
      pills: ["Multi-page site", "Services", "Contact"],
      meta: "Sample · Company website"
    },
    {
      slug: "field",
      kind: "Online shop",
      title: "Field & Grain",
      subtitle: "A catalog, a product page, and a cart.",
      summary: "Browse a few goods, add them to a cart, and stop at the point where payment would start.",
      pills: ["Catalog", "Cart", "Stops before payment"],
      meta: "Sample · Shop"
    },
    {
      slug: "cove",
      kind: "Booking",
      title: "Cove Studio",
      subtitle: "Pick a service, a day, and a time.",
      summary: "A short appointment flow for a clinic, a salon, or a consultant, ending in a confirmation.",
      pills: ["Services", "Calendar", "Confirmation"],
      meta: "Sample · Booking"
    },
    {
      slug: "harborline",
      kind: "Customer app",
      title: "Harborline",
      subtitle: "Sign in, see requests, and read a status.",
      summary: "A small application rather than a brochure: a sign-in and a list of jobs with their state.",
      pills: ["Sign in", "Request list", "Status"],
      meta: "Sample · Customer app"
    }
  ];

  function esc(value) {
    return String(value).replace(/[&<>"]/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[ch];
    });
  }

  function card(sample) {
    var pills = sample.pills.map(function (pill) {
      return "<span class=\"metric-pill\">" + esc(pill) + "</span>";
    }).join("");
    return "<a href=\"" + esc(base + sample.slug + "/") + "\">" +
      "<div class=\"card-media\">" +
        "<img src=\"" + esc(base + sample.slug + "/card.svg") + "\" alt=\"\" width=\"1200\" height=\"750\">" +
        "<span class=\"card-issue\">Sample</span>" +
      "</div>" +
      "<div class=\"card-body\">" +
        "<span class=\"kind\">" + esc(sample.kind) + "</span>" +
        "<h3>" + esc(sample.title) + "</h3>" +
        "<p class=\"card-subtitle\">" + esc(sample.subtitle) + "</p>" +
        "<p class=\"card-summary\">" + esc(sample.summary) + "</p>" +
        "<div class=\"card-metrics\">" + pills + "</div>" +
        "<div class=\"card-cta\"><span>" + esc(sample.meta) + "</span><span>Open sample &rarr;</span></div>" +
      "</div></a>";
  }

  Promise.all(samples.map(function (sample) {
    return fetch(base + sample.slug + "/index.html", { method: "HEAD" }).then(function (response) {
      return response.ok ? sample : null;
    }).catch(function () {
      return null;
    });
  })).then(function (ready) {
    var found = ready.filter(Boolean);
    var section = document.getElementById("samples-section");
    if (!found.length) return;
    if (section) section.hidden = false;
    found.forEach(function (sample) {
      var item = document.createElement("li");
      item.className = "project-card";
      item.innerHTML = card(sample);
      grid.appendChild(item);
    });
  });
})();
