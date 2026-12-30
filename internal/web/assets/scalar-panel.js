// Use Scalar's source-selection callback, including changes made in its own menu.
(() => {
  const root = document.getElementById("panel-reference");
  const config = JSON.parse(root.dataset.configuration);
  const select = slug => {
    document.documentElement.dataset.source = slug;
    window.frameElement?.dispatchEvent(new Event("scalar-source"));
  };
  for (const source of config.sources) {
    source.onDocumentSelect = () => select(source.slug);
    if (source.default) select(source.slug);
  }
  window.Scalar.createApiReference(root, config);
})();
