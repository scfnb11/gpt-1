// Isometric office built from floor-space coordinates and upright sprites.
function office(t, j) {
  const pt = (x, y, z = 0) => [400 + 32 * (x - y), 148 + 16 * (x + y) - z];
  const polygon = (points, color, stroke = "none") =>
    `<polygon points="${points.join(" ")}" fill="${color}" stroke="${stroke}"/>`;
  const top = (x, y, z, w, d, c, b) =>
    polygon(
      [pt(x, y, z), pt(x + w, y, z), pt(x + w, y + d, z), pt(x, y + d, z)],
      c,
      b,
    );
  const box = (x, y, z, w, d, h, c, l, r) =>
    polygon(
      [pt(x, y, z), pt(x, y + d, z), pt(x, y + d, z + h), pt(x, y, z + h)],
      l,
    ) +
    polygon(
      [
        pt(x, y + d, z),
        pt(x + w, y + d, z),
        pt(x + w, y + d, z + h),
        pt(x, y + d, z + h),
      ],
      l,
    ) +
    polygon(
      [
        pt(x + w, y, z),
        pt(x + w, y + d, z),
        pt(x + w, y + d, z + h),
        pt(x + w, y, z + h),
      ],
      r,
    ) +
    top(x, y, z + h, w, d, c);
  const group = (x, y, body, transform = "") =>
    `<g transform="translate(${pt(x, y)}) ${transform}">${body}</g>`;
  const rect = (x, y, w, h, c, r = 0) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
  const plant = (x, y, s = 1) =>
    group(
      x,
      y,
      `<ellipse rx="24" ry="10" fill="#38335433"/><path d="M-17 -26 L-13 0 Q0 10 13 0 L17 -26" fill="#fff2da"/><ellipse cy="-26" rx="17" ry="7" fill="#835956"/>` +
        repeat(
          9,
          (i) =>
            `<path transform="translate(0 -25) rotate(${((i * 49) % 156) - 78})" d="M0 0 Q-17 -24 0 -${40 + i * 2} Q19 -18 0 0" fill="${["#26796a", "#38ab89", "#77d898"][i % 3]}"/>`,
        ),
      "scale(" + s + ")",
    );
  let art = box(0, 0, -18, 11, 11, 18, "#eceaf7", "#797696", "#585671");
  art += repeat(11, (x) =>
    repeat(11, (y) =>
      top(x, y, 0, 1, 1, (x + y) % 2 ? "#f9dbbf" : "#ffe5cc", "#efcaad"),
    ),
  );
  art +=
    box(-0.25, 0, 0, 0.25, 11, 138, "#fff", "#85849e", "#ffceb3") +
    box(0, -0.25, 0, 11, 0.25, 138, "#fff", "#ffe2e1", "#9291b0");
  for (let i = 0; i < 5; i++) {
    art += group(
      0,
      0.3 + i * 2.12,
      rect(-61, -108, 62, 98, "#a19ebe") +
        rect(-58, -105, 56, 90, "url(#sky)") +
        repeat(5, (k) =>
          rect(
            -57 + k * 11,
            -22 - ((i * 13 + k * 23) % 45),
            11,
            7 + ((i * 13 + k * 23) % 45),
            "#ffffff88",
          ),
        ) +
        rect(-31, -106, 3, 91, "#fff") +
        rect(-60, -48, 60, 3, "#fff") +
        rect(-61, -16, 65, 6, "#fff"),
      "skewY(-26.565)",
    );
  }
  art += group(
    3.65,
    0,
    rect(0, -100, 118, 64, "#958fb1", 3) +
      rect(3, -97, 112, 58, "#fff", 2) +
      repeat(
        4,
        (k) =>
          rect(12 + k * 25, -88, 18, 5, "#a3a5be", 2) +
          repeat(1 + (k % 3), (m) =>
            rect(
              12 + k * 25,
              -78 + m * 11,
              17,
              9,
              ["#ffb974", "#81dacf", "#a99bf8", "#efa8bd"][k],
              1,
            ),
          ),
      ),
    "skewY(26.565)",
  );
  art += group(
    7.9,
    0,
    rect(0, -97, 72, 42, "#383552", 6) +
      `<text x="36" y="-69" text-anchor="middle" font-size="23" font-family="Arial" font-weight="bold" fill="#e5dbff">${t.sign || "Orbit"}</text>`,
    "skewY(26.565)",
  );
  art +=
    box(7.8, 0.1, 0, 2.7, 0.78, 34, "#f3c19a", "#b58172", "#956558") +
    repeat(4, (k) =>
      box(
        7.9 + k * 0.64,
        0.87,
        3,
        0.57,
        0.04,
        27,
        "#dbab88",
        "#f3c99f",
        "#bb8d76",
      ),
    );
  art += repeat(22, (k) =>
    group(
      k < 11 ? 0 : k - 11,
      k < 11 ? k : 0,
      `<circle cy="${-126 + 8 * Math.sin(k * 1.5)}" r="6" fill="#fff7be" stroke="#f3b581" stroke-width="2"/>`,
    ),
  );
  art += repeat(6, (k) =>
    box(
      8 + k * 0.21,
      0.4,
      34,
      0.17,
      0.38,
      13 + (k % 3) * 4,
      "#fff",
      colors[k % 5],
      "#b093bd",
    ),
  );
  art += group(9.94, 0.55, plant(0, 0, 0.54), "translate(-400 -182)");
  art += plant(10.3, 1.5, 0.85) + plant(0.7, 9.7, 1.15);
  art +=
    top(5, 5, 1, 5, 5, "#c2b1ec") +
    top(5.2, 5.2, 1, 4.6, 4.6, "#c2b1ec", "#ede6ff");
  art += group(
    5.7,
    5.7,
    repeat(
      6,
      (k) =>
        `<ellipse transform="rotate(${60 * k})" cy="-15" rx="12" ry="16" fill="#fff6e8"/>`,
    ) + '<circle r="11" fill="#ffbf73"/>',
    "scale(1 .54)",
  );
  const seats = [
    [3, 3],
    [2.5, 8],
    [8, 2.5],
    [7.4, 9.75],
    [9.75, 7.4],
  ];
  let badges = "";
  seats.slice(0,t.people.length).forEach(([x, y], i) => {
    const [px, py] = pt(x, y),
      rev = x < y,
      lit = !["완료", "대기 중", "일시정지"].includes(activity(j, i));
    const sprite =
      '<g transform="translate(0 -64) scale(1.14)">' + portrait(i) + "</g>";
    art += group(
      x,
      y,
      `<ellipse rx="52" ry="21" fill="#37325124"/>` +
        rect(-26, -65, 52, 56, "#926c88", 15) +
        rect(-20, -43, 40, 36, colors[i], 12) +
        rect(-13, -33, 26, 22, "#fff7ea", 7) +
        rect(-16, -14, 13, 14, "#fff2dc", 6) +
        rect(4, -14, 13, 14, "#fff2dc", 6) +
        `<g class="${lit ? "typing" : ""}">${sprite}</g>`,
    );
    art += group(
      x,
      y,
      '<ellipse cx="-13" cy="-24" rx="7" ry="6" fill="#fff3e8"/><ellipse cx="13" cy="-24" rx="7" ry="6" fill="#fff3e8"/>',
    );
    const a = x + (rev ? 0.55 : -1.25),
      b = y + (rev ? -1.25 : 0.55);
    const slab = (u, v, z, w, d, h, ...c) =>
      rev
        ? box(a + v, b + u, z, d, w, h, ...c)
        : box(a + u, b + v, z, w, d, h, ...c);
    for (const u of [0.1, 2.28])
      for (const v of [0.12, 0.95])
        art += slab(u, v, 0, 0.12, 0.12, 33, "#d29b80", "#ba8471", "#996f63");
    art +=
      slab(0, 0, 33, 2.5, 1.17, 6, "#fff4df", "#d29a78", "#be8367") +
      slab(0.63, 0.1, 39, 1.15, 0.35, 2, "#79748d", "#55526b", "#55526b") +
      slab(0.99, 0.61, 39, 0.52, 0.35, 3, "#504f6b", "#5d5a75", "#363549") +
      slab(1.2, 0.72, 42, 0.1, 0.09, 9, "#705979", "#705979", "#705979") +
      slab(0.63, 0.72, 50, 1.27, 0.1, 28, "#a58bb5", "#705979", "#574666") +
      slab(2, 0.45, 39, 0.23, 0.23, 10, colors[i], "#fff", "#eee");
    art += group(
      a + (rev ? 0.83 : 1.26),
      b + (rev ? 1.26 : 0.83),
      '<text y="-60" text-anchor="middle" font-size="14" fill="#ffcfe7">♥</text>',
      rev ? "skewY(-26.565)" : "skewY(26.565)",
    );
    badges += `<button class="seat ${lit ? "awake" : ""}" onclick="detail(${i})" style="left:${px / 8}%;top:${(py - (i === 0 ? 112 : 99)) / 6}%;--tone:${colors[i]}"><b>${esc(t.people[i].name)}</b><span>${activity(j, i)}</span></button>`;
  });
  art += plant(10.3, 10.3, 0.95);
  return `<div class="room"><svg viewBox="0 0 800 600"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#85c5f4"/><stop offset="1" stop-color="#eefaff"/></linearGradient></defs>${art}</svg>${badges}</div>`;
}
