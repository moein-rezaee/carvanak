(() => {
  const root = document.getElementById("map");
  if (!window.L) {
    root.textContent = "بارگیری نقشه ممکن نشد. مختصات را دستی وارد کنید.";
    return;
  }
  const point = location.hash.slice(1).split(",").map(parseFloat);
  const saved = point.length === 2 && point.every(Number.isFinite);
  root.textContent = "";
  const map = new L.Map("map", {
    key: root.dataset.key,
    maptype: "neshan",
    center: saved ? point : [35.7, 51.4],
    zoom: saved ? 16 : 12,
  });
  let marker = saved ? L.marker(point).addTo(map) : null;
  map.on("click", ({ latlng }) => {
    if (marker) marker.setLatLng(latlng);
    else marker = L.marker(latlng).addTo(map);
    parent.postMessage(
      { type: "point", x: latlng.lng, y: latlng.lat },
      location.origin,
    );
  });
})();
