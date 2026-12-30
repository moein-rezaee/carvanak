const assert = require("node:assert/strict");
module.exports = async function check(page, label, tone) {
  const dialog = page.getByRole("dialog");
  const button = dialog.getByRole("button", { name: label, exact: true });
  await button.waitFor();
  assert.equal(await button.getAttribute("data-variant"), "soft");
  assert.equal(await button.getAttribute("data-tone"), tone);
  assert.equal(await dialog.getByText(/^(انصراف|بستن|پایان|ثبت)$/).count(), 0);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  assert.ok(await button.isEnabled(), label);
  {
    const matches = await button.evaluate((el, key) => {
      const sample = document.createElement("span");
      sample.style.color = "var(--" + key + "-text)";
      sample.style.backgroundColor = "var(--" + key + "-soft)";
      el.appendChild(sample);
      const ref = getComputedStyle(sample),
        actual = getComputedStyle(el);
      const ok =
        ref.color === actual.color &&
        ref.backgroundColor === actual.backgroundColor;
      sample.remove();
      return ok;
    }, tone);
    assert.ok(matches, label + " must render the expected theme tokens");
  }
  const violations = await dialog.evaluate(async (el) => {
    const report = await window.axe.run(el, {
      runOnly: {
        type: "tag",
        values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
      },
    });
    return report.violations.map((v) => [
      v.id,
      v.nodes.slice(0, 3).map((n) => n.target),
    ]);
  });
  assert.deepEqual(violations, []);
  assert.ok(
    await dialog.evaluate(
      (el) =>
        getComputedStyle(el).direction === "rtl" &&
        el.scrollWidth <= el.clientWidth + 1,
    ),
  );
};
