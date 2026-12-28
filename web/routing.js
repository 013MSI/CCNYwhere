/** Find paths along declared hallway segments and served connector stops. */
function findRoute(config, markers, start, end, preference) {
  const graph = new Map();
  function node(f, x, y, marker = null) {
    const key = JSON.stringify([f, x, y, marker]);
    if (!graph.has(key))
      graph.set(key, { f, x, y, marker, near: [], edges: new Map() });
    return graph.get(key);
  }
  function join(a, b, cost = Math.hypot(a.x - b.x, a.y - b.y)) {
    a.edges.set(b, cost);
    b.edges.set(a, cost);
  }
  const entrance = (f, i) => node(f, markers[i].x, markers[i].y, i);
  config.floors.forEach((_, f) => {
    for (const walk of config.walks) {
      let previous;
      for (const [x, y, ...names] of walk) {
        const point = node(f, x, y);
        if (previous) join(previous, point);
        previous = point;
        for (const name of names) {
          const i = markers.findIndex((m) => m.id === name);
          if (i < 0) continue;
          if (
            config.connectors[name] &&
            !config.connectors[name].stops.includes(f)
          )
            continue;
          point.near.push(i);
          join(point, entrance(f, i));
        }
      }
    }
  });
  markers.forEach(({ id }, i) => {
    const link = config.connectors[id];
    if (!link || (preference !== "any" && preference !== link.type)) return;
    const stops = [...link.stops].sort((a, b) => a - b);
    for (let j = 1; j < stops.length; j++) {
      const a = stops[j - 1],
        b = stops[j];
      join(entrance(a, i), entrance(b, i), 4 * (b - a));
    }
  });
  const from = entrance(...start),
    to = entrance(...end);
  const distances = new Map([[from, 0]]),
    parent = new Map(),
    pending = new Set([from]);
  while (pending.size) {
    let best;
    for (const n of pending)
      if (!best || distances.get(n) < distances.get(best)) best = n;
    pending.delete(best);
    if (best === to) {
      const path = [];
      for (let n = best; n; n = parent.get(n)) path.unshift(n);
      return path;
    }
    for (const [next, cost] of best.edges) {
      const d = distances.get(best) + cost;
      if (d < (distances.get(next) ?? Infinity)) {
        distances.set(next, d);
        parent.set(next, best);
        pending.add(next);
      }
    }
  }
  return [];
}

/** Describe straight runs, turns and floor changes in traversal order. */
function directions(path, floors, display) {
  if (!path.length) return [];
  const first = path[0],
    last = path.at(-1);
  const place = (n) => display(n.marker, n.f);
  if (path.length === 1)
    return [
      "You are already at " + place(first) + " on " + floors[first.f] + ".",
    ];
  const steps = ["Start at " + place(first) + " on " + floors[first.f] + "."];
  let heading;
  for (let i = 0; i < path.length - 1; ) {
    const a = path[i],
      b = path[i + 1];
    if (a.f !== b.f) {
      let j = i + 1;
      while (j + 1 < path.length && path[j + 1].f !== path[j].f) j++;
      steps.push(
        "Take " +
          place(a) +
          (path[j].f > a.f ? " up to " : " down to ") +
          floors[path[j].f] +
          ".",
      );
      heading = null;
      i = j;
      continue;
    }
    const dx = b.x - a.x,
      dy = b.y - a.y;
    if (!dx && !dy) {
      i++;
      continue;
    }
    let j = i + 1;
    while (j + 1 < path.length) {
      const p = path[j],
        q = path[j + 1],
        x = q.x - p.x,
        y = q.y - p.y;
      if (q.f !== a.f || dx * y !== dy * x || dx * x + dy * y <= 0) break;
      j++;
    }
    const target = path[j];
    const names = path
      .slice(i + 1, j)
      .flatMap((n) => n.near)
      .filter(
        (k) =>
          k !== a.marker && k !== target.marker && k !== path[j + 1]?.marker,
      )
      .map((k) => display(k, a.f));
    let action = "Head into the hall";
    if (heading) {
      const cross = heading[0] * dy - heading[1] * dx;
      if (target.marker !== null && j === i + 1 && cross !== 0) {
        steps.push(
          place(target) + " is on your " + (cross > 0 ? "right." : "left."),
        );
        heading = [dx, dy];
        i = j;
        continue;
      }
      action =
        cross > 0
          ? "Turn right"
          : cross < 0
            ? "Turn left"
            : "Continue straight";
    }
    const next = path[j + 1];
    const toward =
      target.marker !== null
        ? " to " + place(target)
        : next?.marker != null
          ? " toward " + place(next)
          : j === i + 1 && a.marker !== null
            ? ""
            : " to the junction";
    if (!heading && target.marker !== null) action = "Walk";

    steps.push(
      action +
        toward +
        (names.length
          ? ", passing " + new Intl.ListFormat("en").format(names.slice(0, 3))
          : "") +
        ".",
    );
    heading = [dx, dy];
    i = j;
  }
  steps.push("Arrive at " + place(last) + " on " + floors[last.f] + ".");
  return steps;
}
