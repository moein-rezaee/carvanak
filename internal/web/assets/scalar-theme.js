// Scalar hard-codes dark-mode on lazy request samples even with forceDarkModeState.
// Keep syntax highlighting and the editor theme in sync with this light document.
(() => {
  const selector = ".request-card.dark-mode";
  const align = node => {
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    if (node.matches(selector)) node.classList.replace("dark-mode", "light-mode");
    for (const card of node.querySelectorAll(selector))
      card.classList.replace("dark-mode", "light-mode");
  };
  align(document.body);
  new MutationObserver(changes => {
    for (const change of changes) {
      if (change.type === "attributes") {
        if (change.target.matches(selector)) align(change.target);
      } else {
        for (const node of change.addedNodes) align(node);
      }
    }
  }).observe(document.body, {subtree: true, childList: true, attributeFilter: ["class"]});
})();
