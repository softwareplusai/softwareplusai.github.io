(function () {
  var grid = document.getElementById("sample-grid");
  if (!grid) return;
  var base = grid.getAttribute("data-base") || "";
  var samples = [
    {
      slug: "halden",
      kind: "Company website",
      title: "Halden & Co.",
      subtitle: "The room is finished before the doors open.",
      summary: "Recent rooms, three ways to hire the studio, and a note with your opening date.",
      pills: ["Multi-page site", "Services", "Contact"],
      meta: "Sample · Company website"
    },
    {
      slug: "field",
      kind: "Online shop",
      title: "Field & Grain",
      subtitle: "Saturday's counter, in a basket.",
      summary: "Olive oil, coffee, honey, and a loaf. Add them, then stop where a card would be taken.",
      pills: ["Catalog", "Cart", "Stops before payment"],
      meta: "Sample · Shop"
    },
    {
      slug: "cove",
      kind: "Booking",
      title: "Cove Studio",
      subtitle: "An hour, held for you.",
      summary: "A facial, a cut, or a first visit. Choose the day and leave with your name on the card.",
      pills: ["Services", "Calendar", "Confirmation"],
      meta: "Sample · Booking"
    },
    {
      slug: "harborline",
      kind: "Customer app",
      title: "Harborline",
      subtitle: "Who is in the building, and what is still open.",
      summary: "Sign in, see the jobs at Harbor Court, and open one to read who is on it.",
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
        "<img src=\"" + esc(base + sample.slug + "/card.webp") + "\" alt=\"\" width=\"1200\" height=\"750\">" +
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
