for (const table of document.querySelectorAll(".margin-history-table, .index-history-table")) {
  const isIndex = table.classList.contains("index-history-table");
  const headers = table.tHead.rows[0].cells;
  if (isIndex && headers.length !== 2) continue;
  const unit = isIndex ? "点" : "亿元";
  const name = isIndex
    ? headers[1].textContent.trim().replace(/（点）$/, "")
    : headers[1].textContent.trim().replace(/（亿元）$/, "").replace(/^沪深/, "沪深合计");
  const rows = Array.from(table.tBodies[0].rows, (row) => {
    const text = row.cells[1].textContent.replaceAll(",", "").trim();
    const value = text !== "" && Number.isFinite(Number(text)) ? Number(text) : null;
    return {date: row.cells[0].textContent.trim(), value};
  });
  if (rows.filter(({value}) => value !== null).length >= 2) {
    attachChart(table, rows, {name, unit, showCaption: !isIndex});
  }
}

function chartScale(rows) {
  const values = rows.flatMap(({value}) => value === null ? [] : [value]);
  const low = Math.min(...values);
  const high = Math.max(...values);
  const range = high - low || Math.max(high * 0.005, 1);
  const base = 10 ** Math.floor(Math.log10(range / 4));
  const step = [1, 2, 5, 10].map((value) => value * base).find((value) => value >= range / 4);
  return {
    min: Math.floor((low - range * 0.06) / step) * step,
    max: Math.ceil((high + range * 0.06) / step) * step,
    step,
  };
}

function attachChart(table, rows, {name, unit, showCaption}) {
  const scale = chartScale(rows);
  const figure = document.createElement("figure");
  figure.className = "series-chart";
  figure.setAttribute("aria-label", `${name}走势（${unit}）`);
  if (showCaption) {
    const caption = document.createElement("figcaption");
    caption.textContent = name;
    figure.append(caption);
  }
  const readout = document.createElement("div");
  readout.className = "series-chart-readout";
  const amount = document.createElement("strong");
  const suffix = document.createElement("span");
  const tradingDay = document.createElement("time");
  readout.append(amount, suffix, tradingDay);
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) return;
  canvas.setAttribute("aria-hidden", "true");
  const control = document.createElement("label");
  control.className = "series-chart-control";
  control.append("查看交易日");
  const input = document.createElement("input");
  input.type = "range";
  input.min = "0";
  input.max = String(rows.length - 1);
  input.step = "1";
  input.setAttribute("aria-label", `查看${name}交易日`);
  control.append(input);
  figure.append(readout, canvas, control);

  const wrapper = table.parentElement;
  const details = document.createElement("details");
  details.className = "series-chart-data";
  const summary = document.createElement("summary");
  summary.textContent = "查看每日数据";
  details.append(summary);
  wrapper.before(figure, details);
  details.append(wrapper);

  const number = new Intl.NumberFormat("zh-CN", {maximumFractionDigits: 2, minimumFractionDigits: 2});
  const axis = new Intl.NumberFormat("zh-CN", {maximumFractionDigits: 2});
  const colors = getComputedStyle(figure);
  const accent = colors.getPropertyValue("--accent");
  const line = colors.getPropertyValue("--line");
  const muted = colors.getPropertyValue("--muted");
  const paper = colors.getPropertyValue("--paper");
  const left = 64;
  const right = 16;
  const top = 18;
  const bottom = 29;
  let selected = rows.length - 1;
  const crossesYears = rows[0].date.slice(0, 4) !== rows.at(-1).date.slice(0, 4);

  function draw() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (width <= left + right || height <= top + bottom) return;
    const ratio = window.devicePixelRatio || 1;
    const {min, max, step} = scale;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const x = (index) => left + index / (rows.length - 1) * (width - left - right);
    const y = (value) => top + (max - value) / (max - min) * (height - top - bottom);
    context.font = "12px system-ui, sans-serif";
    context.fillStyle = muted;
    context.strokeStyle = line;
    context.textAlign = "right";
    context.textBaseline = "middle";
    for (let value = min; value <= max + step * 0.1; value += step) {
      context.beginPath();
      context.moveTo(left, y(value));
      context.lineTo(width - right, y(value));
      context.stroke();
      context.fillText(axis.format(value), left - 8, y(value));
    }
    context.textBaseline = "top";
    // End labels are aligned inward, so leave room for half an extra label on each side.
    const labelWidth = context.measureText(crossesYears ? "0000-00" : "00-00").width;
    const capacity = Math.floor((width - left - right) / (labelWidth + 12)) - 1;
    const ticks = Math.min(rows.length - 1, 5, Math.max(1, capacity));
    for (let i = 0; i <= ticks; i += 1) {
      const index = Math.round(i / ticks * (rows.length - 1));
      context.textAlign = i === 0 ? "left" : i === ticks ? "right" : "center";
      const date = rows[index].date;
      context.fillText(crossesYears ? date.slice(0, 7) : date.slice(5), x(index), height - 20);
    }

    context.strokeStyle = accent;
    context.lineWidth = 2.5;
    context.lineJoin = "round";
    context.beginPath();
    let drawing = false;
    for (const [index, point] of rows.entries()) {
      if (point.value === null) {
        drawing = false;
        continue;
      }
      if (drawing) context.lineTo(x(index), y(point.value));
      else context.moveTo(x(index), y(point.value));
      drawing = true;
    }
    context.stroke();

    const point = rows[selected];
    context.lineWidth = 1;
    context.setLineDash([4, 4]);
    context.beginPath();
    context.moveTo(x(selected), top);
    context.lineTo(x(selected), height - bottom);
    context.stroke();
    context.setLineDash([]);
    if (point.value !== null) {
      context.fillStyle = accent;
      context.strokeStyle = paper;
      context.lineWidth = 2;
      context.beginPath();
      context.arc(x(selected), y(point.value), 4.5, 0, 2 * Math.PI);
      context.fill();
      context.stroke();
    }
  }

  if (!showCaption) document.addEventListener("compare-day", (event) => {
    const offset = rows.findIndex(point => point.date === event.detail);
    if (offset >= 0 && offset !== selected) select(offset, false);
  });
  function select(index, broadcast = true) {
    selected = index;
    const {date, value} = rows[index];
    if (!showCaption && broadcast) document.dispatchEvent(new CustomEvent("compare-day", {detail: date}));
    tradingDay.dateTime = date;
    tradingDay.textContent = date;
    amount.textContent = value === null ? "数据缺失" : number.format(value);
    suffix.textContent = value === null ? "" : unit;
    input.value = String(index);
    input.setAttribute("aria-valuetext", `${date}，${amount.textContent}${suffix.textContent}`);
    draw();
  }

  input.addEventListener("input", () => select(Number(input.value)));
  function selectAtPointer(event) {
    const width = canvas.clientWidth;
    if (width <= left + right) return;
    const fraction = (event.clientX - canvas.getBoundingClientRect().left - left) / (width - left - right);
    const next = Math.round(Math.max(0, Math.min(1, fraction)) * (rows.length - 1));
    if (next !== selected) select(next);
  }

  canvas.addEventListener("pointerdown", selectAtPointer);
  canvas.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "touch") selectAtPointer(event);
  });
  new ResizeObserver(draw).observe(canvas);
  select(selected);
}
