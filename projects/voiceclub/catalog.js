(function () {
  const stations = document.querySelectorAll(".station");
  stations.forEach((station) => {
    const button = station.querySelector("button");
    button.addEventListener("click", () => {
      stations.forEach((item) => {
        const on = item === station;
        item.classList.toggle("is-on", on);
        item.querySelector("button").setAttribute("aria-expanded", on ? "true" : "false");
      });
    });
  });

  const links = [...document.querySelectorAll(".rail a")];
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (sections.length) {
    const mark = () => {
      const line = window.scrollY + Math.min(220, window.innerHeight * 0.28);
      let current = sections[0];
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top + window.scrollY <= line) current = section;
      });
      links.forEach((link) => {
        const on = link.getAttribute("href") === "#" + current.id;
        if (on) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    };
    mark();
    document.addEventListener("scroll", mark, { passive: true });
  }

  const lines = [
    {
      who: "Line 1",
      time: "0.47 – 4.26",
      start: 4,
      width: 28,
      say: "Do you really think it can translate our talks into another language?",
      tr: "Do you really think it can translate our talks into another language?",
    },
    {
      who: "Line 2",
      time: "6.33 – 9.97",
      start: 52,
      width: 32,
      say: "Of course, that is what it is for, and I have named it Voice Cub.",
      tr: "Of course, that is what it is for, and I have named it Voice Cub.",
    },
  ];

  const script = document.querySelector(".script");
  const speechLane = document.querySelector('[data-lane="speech"]');
  const field = document.querySelector("#line-field");
  const burn = document.querySelector(".caption-burn");
  const who = document.querySelector("#line-who");
  const status = document.querySelector("#line-status");
  const regen = document.querySelector("#regen");
  let current = 0;
  let edited = false;

  function paint(index) {
    current = index;
    const line = lines[index];
    script.querySelectorAll("button").forEach((button, i) => {
      if (i === index) button.setAttribute("aria-current", "true");
      else button.removeAttribute("aria-current");
    });
    speechLane.querySelectorAll(".block").forEach((block, i) => {
      block.classList.toggle("is-hot", i === index);
    });
    field.value = line.tr;
    burn.textContent = line.tr;
    who.textContent = line.who + " · " + line.time;
    edited = false;
    status.textContent = "Original timing held. The voice script is editable.";
  }

  lines.forEach((line, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.innerHTML =
      "<small>" + line.who + " · " + line.time + "</small>" +
      line.say +
      '<span class="tr"></span>';
    button.querySelector(".tr").textContent = line.tr;
    button.addEventListener("click", () => paint(index));
    script.appendChild(button);

    const block = document.createElement("span");
    block.className = "block speech";
    block.style.left = line.start + "%";
    block.style.width = line.width + "%";
    block.title = line.say;
    speechLane.appendChild(block);
  });
  paint(0);

  field.addEventListener("input", () => {
    edited = field.value.trim() !== lines[current].tr;
    burn.textContent = field.value.trim() || "…";
    status.textContent = edited
      ? "Line changed. Regenerate speaks only this segment."
      : "Original timing held. The voice script is editable.";
  });

  regen.addEventListener("click", () => {
    regen.disabled = true;
    status.innerHTML = '<span class="dot"></span>Generating segment voice…';
    window.setTimeout(() => {
      lines[current].tr = field.value.trim() || lines[current].tr;
      const label = script.querySelectorAll("button")[current].querySelector(".tr");
      label.textContent = lines[current].tr;
      regen.disabled = false;
      status.innerHTML = '<span class="dot ready"></span>Line ready. Same speaker, new words, bed untouched.';
      edited = false;
    }, 900);
  });

  const tools = document.querySelectorAll(".toolrail button");
  const toolCopy = {
    timeline: "Lanes for speech, background, and clone. Snap at 24, 25, 30, or 60.",
    frame: "Crop and frame the picture without leaving the transcript.",
    captions: "The burned line follows the segment under the playhead.",
    voice: "Per-line voice, tone, and a regenerate that keeps the reference clip.",
    audio: "Separate speech, enhance the vocal, or prompt the sound of a segment.",
    export: "Export packs the picture, the new voice, and the original bed.",
  };
  tools.forEach((tool) => {
    tool.addEventListener("click", () => {
      tools.forEach((item) => item.setAttribute("aria-pressed", item === tool ? "true" : "false"));
      status.textContent = toolCopy[tool.dataset.tool];
    });
  });

  const mixer = document.querySelector(".mixer");
  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-lang]").forEach((item) => {
        item.setAttribute("aria-pressed", item === button ? "true" : "false");
      });
      const dubbed = button.dataset.lang === "zh";
      mixer.classList.toggle("is-dubbed", dubbed);
      document.querySelector("#mix-caption").textContent = dubbed
        ? "Same bed. New line. The speaker is the reference clip."
        : "Source picture. Voice, music, and room still braided together.";
    });
  });

  document.querySelectorAll("[data-layer]").forEach((button) => {
    button.addEventListener("click", () => {
      const on = button.getAttribute("aria-pressed") !== "true";
      button.setAttribute("aria-pressed", on ? "true" : "false");
      const lane = mixer.querySelector('[data-score="' + button.dataset.layer + '"]');
      lane.classList.toggle("is-off", !on);
    });
  });

  const play = document.querySelector("#mix-play");
  play.addEventListener("click", () => {
    const on = !mixer.classList.contains("is-playing");
    mixer.classList.toggle("is-playing", on);
    play.setAttribute("aria-pressed", on ? "true" : "false");
    play.textContent = on ? "Pause the layback" : "Play the layback";
  });
})();
