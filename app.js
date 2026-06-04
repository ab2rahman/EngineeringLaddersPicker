const axes = {
  technology: [
    ["Adopts", "actively learns and adopts the technology and tools defined by the team"],
    ["Specializes", "is the go-to person for one or more technologies and takes initiative to learn new ones"],
    ["Evangelizes", "researches, creates proofs of concept and introduces new technologies to the team"],
    ["Masters", "has very deep knowledge about the whole technology stack of the system"],
    ["Creates", "designs and creates new technologies that are widely used by internal or external teams"]
  ],
  system: [
    ["Enhances", "successfully pushes new features and bug fixes to improve and extend the system"],
    ["Designs", "designs and implements medium to large size features while reducing the system's tech debt"],
    ["Owns", "owns the production operation and monitoring of the system and is aware of its SLAs"],
    ["Evolves", "evolves the architecture to support future requirements and defines its SLAs"],
    ["Leads", "leads the technical excellence of the system and creates plans to mitigate outages"]
  ],
  people: [
    ["Learns", "quickly learns from others and consistently steps up when it is required"],
    ["Supports", "proactively supports other team members and helps them to be successful"],
    ["Mentors", "mentors others to accelerate their career growth and encourages them to participate"],
    ["Coordinates", "coordinates team members, provides effective feedback, and moderates discussions"],
    ["Manages", "manages team members' career, expectations, performance, and happiness"]
  ],
  process: [
    ["Follows", "follows the team processes, delivering a consistent flow of features to production"],
    ["Enforces", "enforces team processes and makes sure everybody understands benefits and tradeoffs"],
    ["Challenges", "challenges team processes, looking for ways to improve them"],
    ["Adjusts", "adjusts team processes, listens to feedback, and guides the team through changes"],
    ["Defines", "defines the right processes for the team's maturity level, balancing agility and discipline"]
  ],
  influence: [
    ["Subsystem", "makes an impact on one or more subsystems or team pods"],
    ["Team", "makes an impact on the whole team, not just on specific parts of it"],
    ["Multiple Teams", "makes an impact on the whole team and on other teams"],
    ["Company", "makes an impact on the whole technology organization"],
    ["Community", "makes an impact on the technology community"]
  ]
};

const referenceRoles = {
  Developer: {
    D1: [1, 1, 1, 1, 1],
    D2: [1, 2, 2, 2, 1],
    D3: [2, 2, 2, 3, 2],
    D4: [3, 3, 3, 3, 2],
    D5: [4, 4, 3, 4, 3],
    D6: [5, 5, 3, 4, 4],
    D7: [5, 5, 3, 4, 5]
  },
  "Tech Lead": {
    TL4: [2, 3, 4, 4, 1],
    TL5: [3, 4, 4, 5, 2],
    TL6: [4, 5, 4, 5, 3],
    TL7: [4, 5, 4, 5, 4]
  },
  "Technical Program Manager": {
    TPM4: [2, 2, 4, 4, 3],
    TPM5: [2, 2, 4, 5, 3],
    TPM6: [2, 3, 5, 5, 4],
    TPM7: [2, 4, 5, 5, 5]
  },
  "Engineering Manager": {
    EM5: [3, 3, 5, 4, 2],
    EM6: [3, 4, 5, 5, 2],
    EM7: [3, 4, 5, 5, 3]
  }
};

const roleDescriptions = {
  Developer: "Also known as programmer or software engineer; this ladder requires deep technical expertise.",
  "Tech Lead":
    "Also known as dev lead; this ladder owns the system and balances hands-on development, architecture knowledge, and production support.",
  "Technical Program Manager":
    "This ladder coordinates and drives to completion initiatives that span multiple teams.",
  "Engineering Manager":
    "Also known as dev manager; this ladder is responsible for consistent delivery, career growth, and team happiness."
};

const frameworkSummary = [
  "Engineering Ladders is designed to support meaningful career conversations about expectations, evidence, and next-level growth.",
  "The framework has four ladders: Developer, Tech Lead, Technical Program Manager, and Engineering Manager.",
  "It uses five axes: Technology, System, People, Process, and Influence. Influence is treated as an orthogonal scope dimension.",
  "Each axis has five levels, and each level includes the previous levels. For example, someone who evangelizes technology also specializes and adopts it.",
  "The reference should be used as guidance for career conversations, not as a rigid promotion checklist."
];

const axisKeys = Object.keys(axes);
const axisLabels = {
  technology: "Technology",
  system: "System",
  people: "People",
  process: "Process",
  influence: "Influence"
};

const state = {
  values: {
    technology: null,
    system: null,
    people: null,
    process: null,
    influence: null
  }
};

const elements = {
  axisControls: document.querySelector("#axis-controls"),
  reset: document.querySelector("#reset-current"),
  copy: document.querySelector("#copy-summary"),
  exportPdf: document.querySelector("#export-pdf"),
  matches: document.querySelector("#matches-list"),
  heading: document.querySelector("#summary-heading"),
  copyText: document.querySelector("#summary-copy"),
  grid: document.querySelector("#summary-grid"),
  guide: document.querySelector("#guide-list"),
  canvas: document.querySelector("#radar-chart"),
  printReport: document.querySelector("#print-report")
};

function init() {
  axisKeys.forEach((axisKey) => {
    const card = document.createElement("section");
    card.className = "axis-card";
    card.dataset.axis = axisKey;
    card.innerHTML = `
      <header>
        <h3>${axisLabels[axisKey]}</h3>
        <span class="axis-status" data-status="${axisKey}">Not selected</span>
      </header>
      <div class="level-options" aria-label="${axisLabels[axisKey]} levels"></div>
    `;

    const options = card.querySelector(".level-options");
    axes[axisKey].forEach(([name, description], index) => {
      const level = index + 1;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "level-option";
      button.dataset.axis = axisKey;
      button.dataset.level = String(level);
      button.innerHTML = `
        <span class="level-number">${level}</span>
        <span>
          <strong>${name}</strong>
          <span>${description}</span>
        </span>
      `;
      options.append(button);
    });

    elements.axisControls.append(card);
  });

  elements.axisControls.addEventListener("click", selectLevel);
  elements.reset.addEventListener("click", resetAssessment);
  elements.copy.addEventListener("click", copySummary);
  elements.exportPdf.addEventListener("click", exportPdf);
  render();
}

function selectLevel(event) {
  const button = event.target.closest(".level-option");
  if (!button) return;

  state.values[button.dataset.axis] = Number(button.dataset.level);
  render();
}

function resetAssessment() {
  axisKeys.forEach((axisKey) => {
    state.values[axisKey] = null;
  });
  elements.printReport.innerHTML = "";
  render();
}

function getValues() {
  return axisKeys.map((axisKey) => state.values[axisKey]);
}

function isComplete(values = getValues()) {
  return values.every((value) => value !== null);
}

function getAxisDetail(key, value) {
  const level = axes[key][value - 1];
  return { name: level[0], description: level[1] };
}

function getReferencePositions() {
  return Object.entries(referenceRoles).flatMap(([role, levels]) =>
    Object.entries(levels).map(([code, values]) => ({
      role,
      code,
      values
    }))
  );
}

function scoreMatch(values, referenceValues) {
  const distance = values.reduce((sum, value, index) => sum + Math.abs(value - referenceValues[index]), 0);
  return Math.max(0, Math.round((1 - distance / 20) * 100));
}

function getMatches(values) {
  return getReferencePositions()
    .map((position) => ({
      ...position,
      score: scoreMatch(values, position.values)
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);
}

function summarize(values, matches) {
  const average = values.reduce((sum, value) => sum + value, 0) / values.length;
  const highValue = Math.max(...values);
  const lowValue = Math.min(...values);
  const strongest = axisKeys.filter((_, index) => values[index] === highValue);
  const lowest = axisKeys.filter((_, index) => values[index] === lowValue);
  const influence = getAxisDetail("influence", values[4]);
  const topMatch = matches[0];
  const shape =
    highValue === lowValue
      ? "your selected levels are balanced across all five axes"
      : `your strongest signal is ${formatAxisList(strongest)} and your clearest growth area is ${formatAxisList(lowest)}`;

  return `Your profile averages ${average.toFixed(1)} out of 5 across the Engineering Ladders axes. Based on the reference, ${shape}. Your closest match is ${topMatch.code} (${topMatch.role}) at ${topMatch.score}% similarity, with influence currently at ${influence.name.toLowerCase()} scope.`;
}

function formatAxisList(keys) {
  const labels = keys.map((key) => axisLabels[key].toLowerCase());
  if (labels.length === 1) return labels[0];
  if (labels.length === 2) return `${labels[0]} and ${labels[1]}`;
  return `${labels.slice(0, -1).join(", ")}, and ${labels[labels.length - 1]}`;
}

function copySummary() {
  if (elements.copy.disabled) return;
  navigator.clipboard.writeText(elements.copyText.textContent);
  elements.copy.textContent = "Copied";
  window.setTimeout(() => {
    elements.copy.textContent = "Copy summary";
  }, 1200);
}

function exportPdf() {
  const values = getValues();
  if (!isComplete(values)) return;

  renderPrintReport(values, getMatches(values));
  window.print();
}

function render() {
  const values = getValues();
  const complete = isComplete(values);
  const matches = complete ? getMatches(values) : [];

  renderSelections();
  renderSummary(values, complete, matches);
  renderMatches(values, complete, matches);
  drawRadar(values);
  if (complete) renderPrintReport(values, matches);
  else elements.printReport.innerHTML = "";
}

function renderSelections() {
  axisKeys.forEach((axisKey) => {
    const selected = state.values[axisKey];
    const status = elements.axisControls.querySelector(`[data-status="${axisKey}"]`);
    status.textContent = selected ? `Level ${selected}` : "Not selected";

    elements.axisControls.querySelectorAll(`[data-axis="${axisKey}"].level-option`).forEach((button) => {
      button.classList.toggle("active", Number(button.dataset.level) === selected);
    });
  });
}

function renderSummary(values, complete, matches) {
  elements.grid.innerHTML = "";
  elements.guide.innerHTML = "";
  elements.copy.disabled = !complete;
  elements.exportPdf.disabled = !complete;

  if (!complete) {
    const remaining = values.filter((value) => value === null).length;
    elements.heading.textContent = "Pick all five levels first";
    elements.copyText.textContent = `${remaining} ${remaining === 1 ? "axis still needs" : "axes still need"} a level. Your role and closest ladder match will appear after every axis is selected.`;
    renderSelectedDetails(values);
    return;
  }

  elements.heading.textContent = `Likely result: ${matches[0].code} - ${matches[0].role}`;
  elements.copyText.textContent = summarize(values, matches);
  renderSelectedDetails(values);
}

function renderSelectedDetails(values) {
  const selectedItems = [];

  axisKeys.forEach((axisKey, index) => {
    const value = values[index];
    const pill = document.createElement("div");
    pill.className = "summary-pill";

    if (value === null) {
      pill.innerHTML = `<span>${axisLabels[axisKey]}</span><strong>Choose 1-5</strong>`;
    } else {
      const detail = getAxisDetail(axisKey, value);
      pill.innerHTML = `<span>${axisLabels[axisKey]} ${value}/5</span><strong>${detail.name}</strong>`;

      selectedItems.push(`<li>${axisLabels[axisKey]} level ${value} means ${detail.description}.</li>`);
    }

    elements.grid.append(pill);
  });

  if (selectedItems.length === 0) {
    elements.guide.innerHTML = `
      <p class="reference-note">Each level option on the left includes the Engineering Ladders reference label and description.</p>
    `;
    return;
  }

  elements.guide.innerHTML = `
    <section class="reference-block">
      <h4>Your selected levels</h4>
      <ul>${selectedItems.join("")}</ul>
    </section>
    <section class="reference-block">
      <h4>About the framework</h4>
      <ul>${frameworkSummary.map((item) => `<li>${item}</li>`).join("")}</ul>
    </section>
    <section class="reference-block">
      <h4>Existing role ladders</h4>
      <div class="role-reference-grid">
        ${Object.entries(roleDescriptions)
          .map(([role, description]) => `<article><strong>${role}</strong><p>${description}</p></article>`)
          .join("")}
      </div>
    </section>
    <section class="reference-block">
      <h4>All axis levels</h4>
      ${renderAllAxisLevelsHtml("reference-level-groups")}
    </section>
  `;
}

function renderMatches(values, complete, matches) {
  elements.matches.innerHTML = "";

  if (!complete) {
    const locked = document.createElement("p");
    locked.className = "locked-result";
    locked.textContent = "Complete all five selections to reveal the closest role and level matches.";
    elements.matches.append(locked);
    return;
  }

  matches.forEach((match) => {
    const item = document.createElement("article");
    item.className = "match-item";
    item.innerHTML = `
      <strong>${match.code} - ${match.role}</strong>
      <span>${match.score}% similar to your selected 1-5 levels</span>
      <div class="match-meter" aria-hidden="true"><i style="width: ${match.score}%"></i></div>
    `;
    elements.matches.append(item);
  });
}

function renderPrintReport(values, matches) {
  const generatedAt = new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(new Date());
  const chartImage = createPrintChartImage(values);

  elements.printReport.innerHTML = `
    <div class="print-page">
      <header class="print-header">
        <div>
          <p>Engineering Ladders Assessment</p>
          <h1>${matches[0].code} - ${matches[0].role}</h1>
        </div>
        <span>${generatedAt}</span>
      </header>

      <section class="print-section">
        <h2>Summary</h2>
        <p>${summarize(values, matches)}</p>
      </section>

      <section class="print-chart">
        <img src="${chartImage}" alt="Radar chart for selected engineering levels" />
      </section>

      <section class="print-section">
        <h2>Selected Levels</h2>
        <div class="print-axis-grid">
          ${axisKeys
            .map((axisKey, index) => {
              const detail = getAxisDetail(axisKey, values[index]);
              return `
                <article>
                  <span>${axisLabels[axisKey]} ${values[index]}/5</span>
                  <strong>${detail.name}</strong>
                  <p>${detail.description}.</p>
                </article>
              `;
            })
            .join("")}
        </div>
      </section>
    </div>

    <div class="print-page">
      <section class="print-section print-section-first">
        <h2>Framework Notes</h2>
        <ul class="print-notes">
          ${frameworkSummary.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </section>

      <section class="print-section">
        <h2>Existing Role Ladders</h2>
        <div class="print-role-grid">
          ${Object.entries(roleDescriptions)
            .map(([role, description]) => `<article><strong>${role}</strong><p>${description}</p></article>`)
            .join("")}
        </div>
      </section>

      <section class="print-section">
        <h2>Closest Reference Matches</h2>
        <div class="print-match-list">
          ${matches
            .map(
              (match) => `
                <article>
                  <strong>${match.code} - ${match.role}</strong>
                  <span>${match.score}% similarity</span>
                </article>
              `
            )
            .join("")}
        </div>
      </section>

      <footer class="print-footer">
        Based on the Engineering Ladders reference: engineeringladders.com
      </footer>
    </div>
  `;
}

function renderAllAxisLevelsHtml(className) {
  return `
    <div class="${className}">
      ${axisKeys
        .map(
          (axisKey) => `
            <article>
              <h5>${axisLabels[axisKey]}</h5>
              <ol>
                ${axes[axisKey]
                  .map(([name, description]) => `<li><strong>${name}</strong><span>${description}</span></li>`)
                  .join("")}
              </ol>
            </article>
          `
        )
        .join("")}
    </div>
  `;
}

function drawRadar(values) {
  const canvas = elements.canvas;
  drawRadarOnCanvas(canvas, values, {
    text: "#f5f7fa",
    muted: "#9aa4b2",
    grid: "rgba(154, 164, 178, 0.18)",
    gridStrong: "rgba(0, 175, 255, 0.34)",
    green: "#00e676",
    blue: "#00afff",
    fill: "rgba(0, 230, 118, 0.16)",
    background: null,
    font: "Inter, sans-serif"
  });
}

function createPrintChartImage(values) {
  const canvas = document.createElement("canvas");
  canvas.width = 560;
  canvas.height = 560;
  drawRadarOnCanvas(canvas, values, {
    text: "#111827",
    muted: "#111827",
    grid: "#cbd5e1",
    gridStrong: "#64748b",
    green: "#059669",
    blue: "#0284c7",
    fill: "rgba(5, 150, 105, 0.16)",
    background: "#ffffff",
    font: "Inter, sans-serif"
  });
  return canvas.toDataURL("image/png");
}

function drawRadarOnCanvas(canvas, values, colors) {
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  const center = width / 2;
  const radius = Math.min(width, height) * 0.25;
  const labelOffset = Math.min(width, height) * 0.085;

  ctx.clearRect(0, 0, width, height);
  if (colors.background) {
    ctx.fillStyle = colors.background;
    ctx.fillRect(0, 0, width, height);
  }
  ctx.lineWidth = 1;
  ctx.font = `700 18px ${colors.font}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  for (let ring = 1; ring <= 5; ring += 1) {
    ctx.beginPath();
    axisKeys.forEach((_, index) => {
      const point = polarPoint(center, center, (radius * ring) / 5, index);
      if (index === 0) ctx.moveTo(point.x, point.y);
      else ctx.lineTo(point.x, point.y);
    });
    ctx.closePath();
    ctx.strokeStyle = ring === 5 ? colors.gridStrong : colors.grid;
    ctx.stroke();
  }

  axisKeys.forEach((key, index) => {
    const end = polarPoint(center, center, radius, index);
    const label = polarPoint(center, center, radius + labelOffset, index);
    ctx.beginPath();
    ctx.moveTo(center, center);
    ctx.lineTo(end.x, end.y);
    ctx.strokeStyle = colors.grid;
    ctx.stroke();
    ctx.fillStyle = colors.text;
    ctx.fillText(axisLabels[key], label.x, label.y);
  });

  if (!isComplete(values)) {
    ctx.fillStyle = colors.muted;
    ctx.font = `800 22px ${colors.font}`;
    ctx.fillText("Complete all 5 axes", center, center);
    return;
  }

  ctx.beginPath();
  values.forEach((value, index) => {
    const point = polarPoint(center, center, (radius * value) / 5, index);
    if (index === 0) ctx.moveTo(point.x, point.y);
    else ctx.lineTo(point.x, point.y);
  });
  ctx.closePath();
  ctx.fillStyle = colors.fill;
  ctx.strokeStyle = colors.green;
  ctx.lineWidth = 4;
  ctx.fill();
  ctx.stroke();

  values.forEach((value, index) => {
    const point = polarPoint(center, center, (radius * value) / 5, index);
    ctx.beginPath();
    ctx.arc(point.x, point.y, 7, 0, Math.PI * 2);
    ctx.fillStyle = index === 4 ? colors.blue : colors.green;
    ctx.fill();
  });
}

function polarPoint(cx, cy, radius, index) {
  const angle = -Math.PI / 2 + (index * Math.PI * 2) / axisKeys.length;
  return {
    x: cx + Math.cos(angle) * radius,
    y: cy + Math.sin(angle) * radius
  };
}

init();
