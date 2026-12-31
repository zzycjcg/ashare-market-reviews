(() => {
  const tables = Array.from(document.querySelectorAll("#article .table-scroll > table, #insights .table-scroll > table"))
    .filter((table) => table.tHead);
  const dialogContent = document.querySelector(".stock-list-content");
  let frame = 0;

  // The horizontal overflow wrapper also contains CSS sticky positioning.
  // Move the real header within the table so columns stay aligned during horizontal scrolling.
  function measure(table, viewportTop) {
    const header = table.tHead;
    const bounds = table.getBoundingClientRect();
    const maxOffset = bounds.height - header.getBoundingClientRect().height;
    const offset = Math.max(0, Math.min(viewportTop - bounds.top, maxOffset));
    return { header, offset: `${offset}px` };
  }

  function update() {
    frame = 0;
    const positions = tables.map((table) => measure(table, 0));
    const dialogTable = dialogContent?.querySelector(".table-scroll > table");
    if (dialogTable?.tHead) {
      positions.push(measure(dialogTable, dialogContent.getBoundingClientRect().top));
    }
    for (const { header, offset } of positions) {
      if (header.style.getPropertyValue("--table-head-offset") !== offset) {
        header.style.setProperty("--table-head-offset", offset);
      }
    }
  }

  function scheduleUpdate() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  // Capture scroll events from the page and the independently scrolling stock-list dialog.
  window.addEventListener("scroll", scheduleUpdate, { capture: true, passive: true });
  window.addEventListener("resize", scheduleUpdate);
  window.addEventListener("pageshow", scheduleUpdate);
  document.addEventListener("toggle", scheduleUpdate, true);
  scheduleUpdate();
})();
