const dialog = document.getElementById("stock-list-dialog");
const appendix = document.getElementById("classification-stock-lists");

function enableTableSorting(table) {
  const headers = [...table.tHead.rows[0].cells];
  const body = table.tBodies[0];
  if (body.rows.length < 2) return;

  const originalRows = [...body.rows];
  const collator = new Intl.Collator("zh-CN", {numeric: true});
  headers.forEach((header, index) => {
    const stamp = header.querySelector("time.column-day");
    const label = stamp ? header.firstChild.textContent.trim() : header.textContent.trim();
    if (label === "最后封板时间" && originalRows.every(row => row.cells[index].textContent.trim() === "—")) return;
    const isReturn = label.endsWith("收益率");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "stock-list-sort";
    button.setAttribute("aria-label", `按${label}排序`);
    button.append(label);
    const indicator = document.createElement("span");
    indicator.className = "stock-list-sort-indicator";
    indicator.setAttribute("aria-hidden", "true");
    button.append(indicator);
    header.replaceChildren(button);
    if (stamp) header.append(stamp);

    button.addEventListener("click", () => {
      const currentOrder = header.getAttribute("aria-sort");
      const ascending = currentOrder === null ? !isReturn : currentOrder === "descending";
      const values = originalRows.map((row) => {
        const value = row.cells[index].textContent.trim();
        const number = isReturn ? Number.parseFloat(value) : null;
        const missing = isReturn ? !Number.isFinite(number) : value === "" || value === "—";
        return {row, value, number, missing};
      });
      values.sort((a, b) => {
        if (a.missing || b.missing) return Number(a.missing) - Number(b.missing);
        const comparison = isReturn
          ? a.number - b.number
          : collator.compare(a.value, b.value);
        return ascending ? comparison : -comparison;
      });
      body.append(...values.map(({row}) => row));
      for (const cell of headers) cell.removeAttribute("aria-sort");
      header.setAttribute("aria-sort", ascending ? "ascending" : "descending");
    });
  });
}

if (appendix && typeof dialog?.showModal === "function") {
  const title = document.getElementById("stock-list-title");
  const content = dialog.querySelector(".stock-list-content");
  const links = [...document.querySelectorAll("a[data-stock-list]")];
  let opener;
  let ready = 0;

  for (const link of links) {
    const heading = document.getElementById(link.dataset.stockList);
    const caption = heading?.nextElementSibling;
    const stocks = caption?.nextElementSibling;
    const theme = link.dataset.stockList.startsWith("题材依据-");
    const list = theme ? stocks?.localName === "ul"
      : stocks?.localName === "ol" || stocks?.classList.contains("table-scroll");
    if (!appendix.contains(heading) || caption?.localName !== "p" || !list) {
      continue;
    }

    if (theme && link.textContent === "未明确") link.classList.add("theme-unclear");
    ready += 1;
    link.setAttribute("aria-haspopup", "dialog");
    link.setAttribute("aria-label", `${link.textContent} · ${caption.textContent}`);
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || dialog.open) return;
      event.preventDefault();
      opener = link;
      title.textContent = caption.textContent;
      content.replaceChildren(stocks.cloneNode(true));
      const table = content.querySelector("table");
      if (table?.tHead?.rows.length && table.tBodies.length) enableTableSorting(table);
      dialog.showModal();
      content.scrollTop = 0;
    });
  }

  if (ready && ready === links.length && !links.some((link) => link.hash === location.hash)) {
    appendix.hidden = true;
  }
  dialog.addEventListener("close", () => opener?.focus({ preventScroll: true }));
}
