// Build only the approved Lucide symbols used by live navigation.
const fs = require("node:fs"),
  vm = require("node:vm");
const icons = vm.runInNewContext(
  fs.readFileSync("../preview/icons.js", "utf8") + ";icons",
);
Object.assign(icons,{
 'eye-off':'<path d="m2 2 20 20M9.9 4.3A10 10 0 0 1 12 4c6 0 10 8 10 8a19 19 0 0 1-3 4M6.5 6.5A19 19 0 0 0 2 12s4 8 10 8a10 10 0 0 0 5.5-2.5M10 10a3 3 0 0 0 4 4"/>',
 info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4h-1m1-4h.01"/>',
 check:'<path d="m5 12 4 4L19 6"/>',
 send:'<path d="M22 2 2 10l8 3 3 8 9-19ZM10 13 22 2"/>',
 paperclip:'<path d="m20 11-8.8 8.8a6 6 0 0 1-8.5-8.5l9-9a4 4 0 1 1 5.7 5.7l-9 9a2 2 0 1 1-2.8-2.8l8.4-8.4"/>',
 reply:'<path d="M9 5 2 12l7 7v-4c7 0 10 1 13 5-1-8-4-11-13-11Z"/>',
 x:'<path d="m6 6 12 12M6 18 18 6"/>'
})
const names =
  "eye-off info check send paperclip reply x globe log-out upload pencil trash eye layout-dashboard package users shopping-cart credit-card wallet tags layers messages-square folder-open star heart bell user-round map-pin ticket-percent settings store moon sun chart-no-axes-combined clipboard-list box boxes truck badge-check calendar-days shopping-bag shield-check search list-filter menu layout-grid funnel ellipsis sliders-horizontal download chevron-down plus minus chevron-left circle-help rotate-ccw panel-right".split(
    " ",
  );
fs.writeFileSync(
  "../../internal/web/assets/navigation.svg",
  '<svg xmlns="http://www.w3.org/2000/svg">\n' +
    names
      .map((name) => {
        if (!icons[name]) throw Error(name);
        return (
          '<symbol id="' +
          name +
          '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
          icons[name].replaceAll("\n", "") +
          "</symbol>"
        );
      })
      .join("\n") +
    "\n</svg>\n",
);
