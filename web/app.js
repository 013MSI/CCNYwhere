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
const config = review.routing;
const floors = config?.floors ?? [review.title];
const source = config?.source ?? 0;
let floor = source,
  path = [],
  routing = false,
  allPlans = false;
const markers = doors.map(([, x, y], i) => ({ id: id(i), x, y }));
const serves = (i, f) => config?.connectors[id(i)]?.stops.includes(f) ?? true;
const labelKey = (i, f = floor) => (f === source ? id(i) : f + "::" + id(i));
const name = (i, f = floor) => labels[labelKey(i, f)] || id(i);
const display = (i, f) =>
  name(i, f) === id(i) ? id(i) : name(i, f) + " (" + id(i) + ")";
const validKeys = new Set(
  floors.flatMap((_, f) => doors.map((_, i) => labelKey(i, f))),
);
const decode = (value) => value.split(",").map(Number);
function options() {
  const choices = [];
  floors.forEach((title, f) =>
    doors.forEach((_, i) => {
      if (serves(i, f))
        choices.push([title + " · " + display(i, f), [f, i].join(",")]);
    }),
  );
  for (const field of ["start", "end"]) {
    const el = $(field),
      old = el.value;
    el.replaceChildren(
      ...choices.map(([title, value]) => new Option(title, value)),
    );
    el.value = old || (field === "start" ? choices[0][1] : choices.at(-1)[1]);
  }
}
function showLevels() {
  $("floor").textContent =
    mode === "scan"
      ? floors[source]
      : mode === "model" && config
        ? "Building overview"
        : allPlans
          ? "Route floors"
          : floors[floor];
  $("levels").replaceChildren();
  $("routeKey").hidden = !path.length;
  if (!config || mode === "scan") return;
  const tabs = floors.map((title, f) => [title, f]);
  if (mode === "plan" && new Set(path.map((n) => n.f)).size > 1)
    tabs.unshift(["Route floors", -1]);
  for (const [title, f] of tabs) {
    const button = document.createElement("button");
    button.textContent = title;
    button.classList.toggle(
      "active",
      f === (mode === "plan" && allPlans ? -1 : floor),
    );
    button.onclick = () => {
      allPlans = f === -1;
      if (f >= 0) floor = f;
      zoom = 1;
      update();
    };
    $("levels").append(button);
  }
}
function calculate(reset = false) {
  const start = decode($("start").value),
    end = decode($("end").value);
  path = findRoute(config, markers, start, end, $("preference").value);
  $("journey").hidden = false;
  $("summary").textContent = path.length
    ? floors[start[0]] +
      " · " +
      name(start[1], start[0]) +
      " → " +
      floors[end[0]] +
      " · " +
      name(end[1], end[0])
    : "No route with these stops";
  const steps = path.length
    ? directions(path, floors, display)
    : ["Try another connection or check the floor stops."];
  $("steps").replaceChildren(
    ...steps.map((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      return li;
    }),
  );
  if (reset) {
    [floor, selected] = start;
    zoom = 1;
    allPlans = new Set(path.map((n) => n.f)).size > 1;
  }
}
function clearRoute() {
  path = [];
  routing = false;
  allPlans = false;
  $("journey").hidden = true;
  update();
}
if (config) {
  $("planner").hidden = $("pick").hidden = false;
  options();
  $("planner").onsubmit = (e) => {
    e.preventDefault();
    routing = true;
    calculate(true);
    if (mode === "scan") switchView("plan");
    update();
  };
  function changed() {
    if (routing) $("planner").requestSubmit();
  }
  for (const field of ["start", "end", "preference"])
    $(field).onchange = changed;
  $("swap").onclick = () => {
    const tmp = $("start").value;
    $("start").value = $("end").value;
    $("end").value = tmp;
    changed();
  };
  $("clear").onclick = clearRoute;
  $("fromHere").onclick = () => {
    $("start").value = [floor, selected].join(",");
    changed();
  };
  $("toHere").onclick = () => {
    $("end").value = [floor, selected].join(",");
    $("planner").requestSubmit();
  };
}

try {
  let data = JSON.parse(localStorage.getItem(key));
  if (data) {
    selected = doors[data.selected] ? data.selected : 0;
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
  if (!serves(selected, floor))
    selected = doors.findIndex((_, i) => serves(i, floor));
  if (config) {
    options();
    if (routing) calculate();
  }
  showLevels();
  $("choice").replaceChildren(
    ...doors.flatMap((_, i) =>
      serves(i, floor) ? [new Option(display(i, floor), i)] : [],
    ),
  );
  $("choice").value = selected;
  $("title").textContent = floors[floor] + " · " + id(selected);
  $("full").hidden = floor !== source;
  $("photo").src = $("full").href =
    "1920/" + String(doors[selected][3]).padStart(5, "0") + ".jpg";
  $("info").textContent =
    floor === source
      ? doors[selected][4] + " · " + doors[selected][3] / 100 + " s"
      : "Simulated floor. Geometry copied from " + floors[source] + ".";
  $("label").value = labels[labelKey(selected)] || "";
  $("status").textContent = "";
  $("count").textContent =
    doors.filter((d, i) => typeof d[0] == "number" && !labels[labelKey(i)])
      .length + " open";
  draw();
}
$("choice").onchange = (e) => {
  selected = +e.target.value;
  update();
};
function commitLabel(value) {
  const text = value.trim();
  if (text === (labels[labelKey(selected)] || "")) {
    $("label").value = text;
    return;
  }
  labels[labelKey(selected)] = text;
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
    e.target.value = labels[labelKey(selected)] || "";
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
              validKeys.has(k) && typeof v === "string" && v.length <= 32,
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
  $("stage").classList.toggle("orbit", m !== "plan");
  angle = m === "model" ? -0.32 : 0;
  tilt = m === "model" ? (config ? 1.15 : 0.65) : m === "scan" ? 1.36 : 0;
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
        (mode === "plan" && config
          ? "Pinch or Ctrl-scroll to zoom."
          : "Scroll to zoom.");
  $("note").textContent =
    m === "scan"
      ? "Sparse COLMAP points from the video. Tracking drift and gaps remain. Labels appear on the schematic views only."
      : config
        ? "Prototype route · Only " +
          floors[source] +
          " was recorded. Other floors are copies. Paths are unverified. Do not use for real navigation."
        : "Approximate layout traced from the walkthrough. Do not use for wayfinding.";
  showLevels();
  draw();
}
for (const m of ["plan", "model", "scan"]) $(m).onclick = () => switchView(m);
$("reset").onclick = () => switchView(mode);
function draw() {
  const sections =
    mode === "plan" && allPlans ? new Set(path.map((n) => n.f)).size : 1;
  c.style.height =
    mode === "model" && config
      ? Math.max(540, floors.length * 182) + "px"
      : sections > 1
        ? sections * Math.min(395, Math.max(330, c.clientWidth * 0.56)) + "px"
        : "";
  let w = c.clientWidth,
    h = c.clientHeight,
    r = devicePixelRatio;
  c.width = w * r;
  c.height = h * r;
  ctx.scale(r, r);
  hits = [];
  let s;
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
  const model = mode === "model";
  const visible = model
    ? floors.map((_, i) => i).reverse()
    : allPlans
      ? [...new Set(path.map((n) => n.f))]
      : [floor];
  const stacked = visible.length > 1,
    band = h / visible.length;
  const spanX =
    width * Math.abs(Math.cos(angle)) + height * Math.abs(Math.sin(angle));
  const spanY =
    height * Math.abs(Math.cos(angle)) + width * Math.abs(Math.sin(angle));
  const padding = model && stacked ? 9 : 62;
  s =
    Math.min(
      (w - 90) / spanX,
      (band - padding) / (spanY * Math.cos(tilt) + 2 * Math.sin(tilt)),
    ) * zoom;
  const position = (f, x, y, z = 0) => {
    const v = project(x - centerX, y - centerY, z);
    v[1] +=
      (visible.indexOf(f) + 0.5) * band -
      h / 2 +
      (model ? s * Math.sin(tilt) : 0);
    return v;
  };
  const dot = (x, y, r, color) => {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  };
  const routeColor = "#254cdb";
  const routeStops = path.filter((p) => p.marker !== null);
  const onRoute = (i, f) => routeStops.some((p) => p.f === f && p.marker === i);
  for (const f of visible) {
    const P = (x, y, z = 0) => position(f, x, y, z);
    const top = visible.indexOf(f) * band;
    if (config) {
      ctx.fillStyle = f === floor ? "#096660" : "#445775";
      ctx.font = "bold 14px system-ui";
      ctx.fillText(floors[f], 12, top + 23);
      if (top > 0 && !model) {
        ctx.fillStyle = "#c9d5e2";
        ctx.fillRect(0, top, w, 1);
      }
    }
    function poly(points, fill, stroke) {
      ctx.beginPath();
      for (const p of points) ctx.lineTo(...P(...p).slice(0, 2));
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
    poly(hall, "#d4e4ec", "#6b8696");
    const faces = [];
    function panel(a, b, z, color) {
      faces.push([
        P((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z / 2)[2],
        [a, b, [...b, z], [...a, z]],
        color,
      ]);
    }
    if (model)
      hall.forEach((a, i) =>
        panel(a, hall[(i + 1) % hall.length], 1.35, "#8caabe77"),
      );
    doors.forEach(([k, x, y], i) => {
      if (!serves(i, f)) return;
      const dx = doors[i][5] === "x" ? 0.42 : 0,
        dy = dx ? 0 : 0.45;
      const color = onRoute(i, f)
        ? routeColor
        : typeof k === "number" && !labels[labelKey(i, f)]
          ? "#965300"
          : "#096660";
      if (model) panel([x - dx, y - dy], [x + dx, y + dy], 1.95, color);
      const [a, b] = P(x, y, model ? 2 : 0);
      const show =
        !model ||
        !stacked ||
        f === floor ||
        typeof k === "string" ||
        onRoute(i, f);
      hits.push({ a, b, i, f, color, top, show });
    });
    faces
      .sort((a, b) => a[0] - b[0])
      .forEach(([, face, color]) => poly(face, color, "#496678"));
  }
  function arrow([x, y], [u, v], vertical) {
    const length = Math.hypot(u - x, v - y);
    if (length < 1) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.atan2(v - y, u - x));
    ctx.lineCap = "round";
    for (const [color, thickness] of [
      ["white", 8],
      [vertical ? "#7536ce" : routeColor, 5],
    ]) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(length, 0);
      ctx.lineWidth = thickness;
      ctx.strokeStyle = color;
      ctx.stroke();
    }
    const count = Math.max(1, Math.floor(length / 64));
    if (length > 13)
      for (let j = 0; j < count; j++) {
        const t = (length * (j + 0.5)) / count;
        ctx.beginPath();
        ctx.moveTo(t - 5, -7);
        ctx.lineTo(t + 5, 0);
        ctx.lineTo(t - 5, 7);
        ctx.closePath();
        ctx.fillStyle = vertical ? "#7536ce" : routeColor;
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(t - 4, -4);
        ctx.lineTo(t + 1, 0);
        ctx.lineTo(t - 4, 4);
        ctx.lineWidth = 2.4;
        ctx.strokeStyle = "white";
        ctx.stroke();
      }
    ctx.restore();
  }
  const at = (p) => position(p.f, p.x, p.y, 0);
  const obstacles = [];
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1],
      b = path[i];
    if (!visible.includes(a.f) || !visible.includes(b.f)) continue;
    if (a.f !== b.f && !model) continue;
    const [x, y] = at(a),
      [u, v] = at(b);
    arrow([x, y], [u, v], a.f !== b.f);
    const n = Math.ceil(Math.hypot(u - x, v - y) / 10);
    for (let k = 0; k < n; k++)
      obstacles.push([x + ((u - x) * k) / n, y + ((v - y) * k) / n]);
  }
  for (const p of routeStops) {
    if (!visible.includes(p.f)) continue;
    const [x, y] = at(p);
    dot(x, y, 8, "white");
    dot(
      x,
      y,
      6,
      p === path[0] ? "#00815a" : p === path.at(-1) ? "#d13950" : "#7536ce",
    );
    obstacles.push([x, y]);
  }
  ctx.font = "600 13px system-ui";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const boxes = [];
  for (const q of hits
    .filter((q) => q.show)
    .sort((a, b) => Number(onRoute(b.i, b.f)) - Number(onRoute(a.i, a.f)))) {
    let { a, b, i, color, f, top } = q,
      t = name(i, f);
    const index = path.findIndex((p) => p.f === f && p.marker === i);
    if (index >= 0) {
      const next = path[index + 1],
        prev = path[index - 1];
      const change =
        next && next.f !== f
          ? (next.f > f ? " ↑ " : " ↓ ") + floors[next.f]
          : "";
      t =
        (index === 0 ? "A · " : index === path.length - 1 ? "B · " : "") +
        t +
        change;
      if (prev && prev.f !== f && !change && index !== path.length - 1)
        t += " · Exit";
    }
    while (ctx.measureText(t).width > 160) t = t.slice(0, -2) + "…";
    const l = ctx.measureText(t).width / 2 + 9;
    let best = Infinity;
    for (let j = 0; j < 14; j++)
      for (let k = 0; k < 12; k++) {
        const x = Math.max(
          l + 4,
          Math.min(w - l - 4, a + Math.cos((k * Math.PI) / 6) * j * 13),
        );
        const y = Math.max(
          top + 17,
          Math.min(top + band - 17, b + Math.sin((k * Math.PI) / 6) * j * 13),
        );
        const score =
          Math.hypot(x - a, y - b) +
          1000 *
            boxes.filter(
              (o) => Math.abs(o.x - x) < o.l + l + 4 && Math.abs(o.y - y) < 30,
            ).length +
          (obstacles.some(
            ([u, v]) => Math.abs(u - x) < l + 6 && Math.abs(v - y) < 19,
          )
            ? 400
            : 0) +
          (config && x - l < 76 && y < top + 36 ? 300 : 0);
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
    dot(a, b, 3, color);
  }
  for (const { x, y, l, color, t, i, f } of boxes) {
    ctx.beginPath();
    ctx.roundRect(x - l, y - 12, l * 2, 24, 7);
    ctx.fillStyle = color;
    ctx.fill();
    if (i === selected && f === floor) {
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
  floor = q.f;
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
  const q = hits.find((o) => o.i === selected && o.f === floor);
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
    mode === "model" && config?.floors.length > 1 ? 0.6 : 0.06,
    Math.min(1.56, drag[3] + (e.clientY - drag[1]) * 0.007),
  );
  draw();
};
c.onpointerup = (e) => {
  if (drag && Math.hypot(e.clientX - drag[0], e.clientY - drag[1]) < 6) {
    let q = markerAt(e);
    if (q) {
      floor = q.f;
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
  if (mode === "plan" && allPlans && !e.ctrlKey && !e.metaKey) return;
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
