// Display HTTP metadata separately from payload examples. Never read credentials,
// copy server text as HTML, or synthesize a JSON body for status-only responses.
(() => {
  const pending = new Set();
  function update(card) {
    const empty = card.querySelector(".empty-state");
    const selected = card.querySelector('.tab-selected, [role="tab"][aria-selected="true"]');
    if (!empty || !selected) return;
    const status = selected.textContent.match(/\b([1-5]\d\d|default)\b/i)?.[0];
    if (!status) return;
    const meaning = selected.textContent.split(status).pop().trim();
    const line = status === "204"
      ? "HTTP 204 No Content\nRequest succeeded. No response body."
      : "HTTP " + status + (meaning ? " " + meaning : "") + "\nNo body example. See the response description below.";
    if (empty.textContent !== line) {
      empty.textContent = line;
      empty.setAttribute("role", "status");
      empty.classList.add("http-status-summary");
    }
  }
  function collect(node) {
    const card = node.closest(".response-card");
    if (card) pending.add(card);
    else for (const child of node.querySelectorAll(".response-card")) pending.add(child);
  }
  new MutationObserver(changes => {
    for (const change of changes) {
      const card = change.target.closest(".response-card");
      if (card) pending.add(card);
      else for (const node of change.addedNodes) if (node.nodeType === 1) collect(node);
    }
    pending.forEach(update);
    pending.clear();
  }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["aria-selected"] });
  document.querySelectorAll(".response-card").forEach(update);
})();
