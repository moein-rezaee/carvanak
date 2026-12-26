// Build only the approved Lucide symbols used by live navigation.
const fs = require("node:fs"),
  vm = require("node:vm");
const icons = vm.runInNewContext(
  fs.readFileSync("../preview/icons.js", "utf8") + ";icons",
);
const names =
  "globe log-out upload pencil trash eye layout-dashboard package users shopping-cart credit-card wallet tags layers messages-square folder-open star heart bell user-round map-pin ticket-percent settings store moon sun chart-no-axes-combined clipboard-list box boxes truck badge-check calendar-days shopping-bag shield-check search list-filter menu layout-grid funnel ellipsis sliders-horizontal download chevron-down plus minus chevron-left circle-help rotate-ccw panel-right".split(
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
