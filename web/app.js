/** Review the recorded entrances and render the two derived views locally. */
const review = JSON.parse(document.getElementById("data").textContent);
const { doors, clouds, hall, key } = review;
const $ = (id) => document.getElementById(id),
  c = $("view"),
  ctx = c.getContext("2d");
let selected = 0,
  mode = "plan",
  angle = 0,
  tilt = 0,
  zoom = 1,
  hits = [],
  drag,
  labels = { ...review.labels };
$("floor").textContent = review.title;
document.title = review.title + " · CCNYwhere";
$("scan").disabled = !clouds.length;
const xs = hall.map((p) => p[0]),
  ys = hall.map((p) => p[1]);
const width = Math.max(...xs) - Math.min(...xs),
  height = Math.max(...ys) - Math.min(...ys);
const centerX = Math.min(...xs) + width / 2,
  centerY = Math.min(...ys) + height / 2;
const id = (i) =>
  typeof doors[i][0] == "number"
    ? "D" + String(doors[i][0]).padStart(2, "0")
    : doors[i][0];
const name = (i) => labels[id(i)] || id(i);
try {
  let data = JSON.parse(localStorage.getItem(key));
  if (data) {
    selected = data.selected || 0;
    labels = { ...review.labels, ...data.live, ...data.draft };
  }
} catch {}
function save() {
  try {
    localStorage.setItem(
      key,
      JSON.stringify({ draft: labels, live: labels, selected }),
    );
  } catch {
    $("status").textContent =
      "Browser storage unavailable. Export your labels.";
  }
}
function update() {
  $("choice").replaceChildren(
    ...doors.map(
      (d, i) =>
        new Option(id(i) + (labels[id(i)] ? " · " + labels[id(i)] : ""), i),
    ),
  );
  $("choice").value = selected;
  $("title").textContent =
    id(selected) + "  /  " + (doors[selected][3] / 100).toFixed(1) + " s";
  $("photo").src = $("full").href =
    "1920/" + String(doors[selected][3]).padStart(5, "0") + ".jpg";
  $("info").textContent = doors[selected][4];
  $("label").value = labels[id(selected)] || "";
  $("status").textContent = "";
  $("count").textContent =
    doors.filter((d, i) => typeof d[0] == "number" && !labels[id(i)]).length +
    " open";
  draw();
}
$("choice").onchange = (e) => {
  selected = +e.target.value;
  update();
};
function commitLabel(value) {
  const text = value.trim();
  if (text === (labels[id(selected)] || "")) {
    $("label").value = text;
    return;
  }
  labels[id(selected)] = text;
  update();
  $("status").textContent = "Saved to both views.";
  save();
}
$("edit").onsubmit = (e) => {
  e.preventDefault();
  $("label").blur();
};
$("label").onblur = (e) => commitLabel(e.target.value);
$("label").onkeydown = (e) => {
  if (e.key === "Escape" && !e.isComposing) {
    e.target.value = labels[id(selected)] || "";
    e.target.blur();
  }
};
$("backup").onclick = () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify({ key, draft: labels, live: labels }, null, 2)]),
  );
  a.download = "review-labels.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
$("restore").onclick = () => $("file").click();
$("file").onchange = async (e) => {
  try {
    let d = JSON.parse(await e.target.files[0].text());
    if (
      d.key !== key ||
      ![d.draft, d.live].every(
        (o) =>
          o &&
          Object.entries(o).every(
            ([k, v]) =>
              doors.some((_, i) => id(i) === k) &&
              typeof v === "string" &&
              v.length <= 32,
          ),
      )
    )
      throw Error();
    if (confirm("Replace the current labels with this backup?")) {
      labels = { ...d.live, ...d.draft };
      update();
      save();
    }
  } catch {
    alert("Select a matching labels backup.");
  }
  e.target.value = "";
};
clouds.forEach(([a, b, pts], i) =>
  $("part").add(new Option(a + "–" + b + " s · " + pts.length + " points", i)),
);
$("part").onchange = () => switchView("scan");
function switchView(m) {
  mode = m;
  angle = m === "model" ? -0.32 : 0;
  tilt = m === "model" ? 0.65 : m === "scan" ? 1.36 : 0;
  zoom = 1;
  for (const t of ["plan", "model", "scan"])
    $(t).classList.toggle("active", t === m);
  $("part").hidden = m !== "scan";
  $("legend").style.display = m === "scan" ? "none" : "flex";
  $("hint").textContent =
    m === "scan"
      ? "Drag to orbit · Scroll to zoom · Each section has its own scale and orientation."
      : "Click a marker to review its frame. Double-click to edit in place. Press Enter or click away to save. Esc cancels. " +
        (m === "model" ? "Drag to orbit. " : "") +
        "Scroll to zoom.";
  $("note").textContent =
    m === "scan"
      ? "Sparse COLMAP points from the video. Tracking drift and gaps remain. Labels appear on the schematic views only."
      : "Approximate layout traced from the walkthrough. Distances and door placements are unverified. Do not use for wayfinding.";
  draw();
}
for (const m of ["plan", "model", "scan"]) $(m).onclick = () => switchView(m);
$("reset").onclick = () => switchView(mode);
function draw() {
  let w = c.clientWidth,
    h = c.clientHeight,
    r = devicePixelRatio;
  c.width = w * r;
  c.height = h * r;
  ctx.scale(r, r);
  hits = [];
  let s =
    Math.min(
      (w - 72) /
        (width * Math.abs(Math.cos(angle)) +
          height * Math.abs(Math.sin(angle))),
      (h - 84) /
        (height * Math.abs(Math.cos(angle)) +
          width * Math.abs(Math.sin(angle))),
    ) * zoom;
  function project(x, y, z = 0) {
    let u = x * Math.cos(angle) - y * Math.sin(angle),
      v = x * Math.sin(angle) + y * Math.cos(angle);
    return [
      w / 2 + u * s,
      h / 2 + (v * Math.cos(tilt) - z * Math.sin(tilt)) * s,
      v * Math.sin(tilt) + z * Math.cos(tilt),
    ];
  }
  if (mode === "scan") {
    ctx.fillStyle = "#112032";
    ctx.fillRect(0, 0, w, h);
    s = Math.min(w, h) * 0.53 * zoom;
    let pts = clouds[+$("part").value][2]
      .map(([x, y, z, ...rgb]) => [...project(x, y, z), rgb])
      .sort((a, b) => a[2] - b[2]);
    for (let [x, y, , rgb] of pts) {
      ctx.fillStyle = "rgb(" + rgb.join(",") + ")";
      ctx.fillRect(x, y, 2.4, 2.4);
    }
    return;
  }
  const P = (x, y, z) => project(x - centerX, y - centerY, z);
  function poly(points, fill, stroke) {
    ctx.beginPath();
    for (let p of points) ctx.lineTo(...P(...p).slice(0, 2));
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
  poly(hall, "#d4e4ec", "#6b8696");
  let faces = [];
  function panel(a, b, z, color) {
    faces.push([
      P((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z / 2)[2],
      [a, b, [...b, z], [...a, z]],
      color,
    ]);
  }
  if (mode === "model")
    hall.forEach((a, i) =>
      panel(a, hall[(i + 1) % hall.length], 1.35, "#8caabe88"),
    );
  doors.forEach(([k, x, y], i) => {
    let dx = doors[i][5] === "x" ? 0.42 : 0,
      dy = dx ? 0 : 0.45;
    let color = typeof k === "number" && !labels[id(i)] ? "#965300" : "#096660";
    if (mode === "model")
      panel([x - dx, y - dy], [x + dx, y + dy], 1.95, color);
    let [a, b] = P(x, y, mode === "model" ? 2 : 0);
    hits.push({ a, b, i, color });
  });
  faces
    .sort((a, b) => a[0] - b[0])
    .forEach(([, f, color]) => poly(f, color, "#496678"));
  ctx.font = "600 13px system-ui";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  let boxes = [];
  for (let q of hits) {
    let { a, b, i, color } = q,
      t = name(i);
    while (ctx.measureText(t).width > 104) t = t.slice(0, -2) + "…";
    let l = ctx.measureText(t).width / 2 + 9;
    let best = Infinity;
    for (let j = 0; j < 13; j++)
      for (let k = 0; k < 12; k++) {
        let x = Math.max(
            l + 4,
            Math.min(w - l - 4, a + Math.cos((k * Math.PI) / 6) * j * 13),
          ),
          y = Math.max(
            17,
            Math.min(h - 17, b + Math.sin((k * Math.PI) / 6) * j * 13),
          );
        let score =
          Math.hypot(x - a, y - b) +
          1000 *
            boxes.filter(
              (o) => Math.abs(o.x - x) < o.l + l + 4 && Math.abs(o.y - y) < 31,
            ).length;
        if (score < best) {
          best = score;
          Object.assign(q, { x, y, l, t });
        }
      }
    boxes.push(q);
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.moveTo(a, b);
    ctx.lineTo(q.x, q.y);
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(a, b, 4, 0, 7);
    ctx.fill();
  }
  for (let { x, y, l, color, t, i } of boxes) {
    ctx.beginPath();
    ctx.roundRect(x - l, y - 12, l * 2, 24, 7);
    ctx.fillStyle = color;
    ctx.fill();
    if (i === selected) {
      ctx.lineWidth = 3;
      ctx.strokeStyle = "#68b9ff";
      ctx.stroke();
      ctx.lineWidth = 1;
    }
    ctx.fillStyle = "white";
    ctx.fillText(t, x, y);
  }
  positionInput();
}
let scrollTimer;
function markerAt(e) {
  return (
    hits.find(
      (o) => Math.abs(e.offsetX - o.x) < o.l && Math.abs(e.offsetY - o.y) < 15,
    ) || hits.find((o) => Math.hypot(e.offsetX - o.a, e.offsetY - o.b) < 8)
  );
}
c.ondblclick = (e) => {
  const q = markerAt(e);
  if (!q) return;
  clearTimeout(scrollTimer);
  selected = q.i;
  update();
  inline.value = $("label").value;
  inline.placeholder = id(selected);
  inline.hidden = false;
  positionInput();
  inline.focus({ preventScroll: true });
  inline.select();
};
const inline = $("quickLabel");
function positionInput() {
  if (inline.hidden) return;
  const q = hits.find((o) => o.i === selected);
  if (!q) return;
  const width = Math.min(
    c.clientWidth,
    Math.max(
      q.l * 2 + 4,
      54,
      Math.min(180, ctx.measureText(inline.value).width + 22),
    ),
  );
  inline.style.width = width + "px";
  inline.style.left =
    Math.max(0, Math.min(q.x - width / 2, c.clientWidth - width)) + "px";
  inline.style.top = q.y - 13 + "px";
}
inline.oninput = positionInput;
inline.onkeydown = (e) => {
  if (e.isComposing) return;
  if (e.key === "Escape" || e.key === "Enter") {
    e.preventDefault();
    if (e.key === "Escape") inline.value = $("label").value;
    inline.blur();
  }
};
inline.onblur = () => {
  inline.hidden = true;
  commitLabel(inline.value);
};
c.onpointerdown = (e) => {
  drag = [e.clientX, e.clientY, angle, tilt];
  c.setPointerCapture(e.pointerId);
};
c.onpointermove = (e) => {
  if (!drag || mode === "plan") return;
  angle = drag[2] + (e.clientX - drag[0]) * 0.008;
  tilt = Math.max(
    0.06,
    Math.min(1.56, drag[3] + (e.clientY - drag[1]) * 0.007),
  );
  draw();
};
c.onpointerup = (e) => {
  if (drag && Math.hypot(e.clientX - drag[0], e.clientY - drag[1]) < 6) {
    let q = markerAt(e);
    if (q) {
      selected = q.i;
      update();
      clearTimeout(scrollTimer);
      if (innerWidth <= 850)
        scrollTimer = setTimeout(() => $("title").scrollIntoView(), 500);
    }
  }
  drag = null;
};
c.onpointercancel = () => (drag = null);
c.onwheel = (e) => {
  e.preventDefault();
  zoom = Math.max(
    0.55,
    Math.min(mode === "scan" ? 8 : 1.3, zoom * Math.exp(-e.deltaY * 0.001)),
  );
  draw();
};
window.onresize = draw;
switchView("plan");
update();
