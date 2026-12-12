import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { sep } from "node:path";
import test from "node:test";

const output = new URL("../dist/", import.meta.url);
const files = (await readdir(output, { recursive: true })).map((file) =>
  file.split(sep).join("/"),
);

test("the public build omits retired walkthroughs and technical specifications", async () => {
  assert.ok(files.includes("index.html") && files.includes("sitemap.xml"));
  // Include lazy chunks and all translations, even if no page links to them.
  const retiredPaths =
    /spufo\/(evidence-collection|image-editing|ruler-recognition|forensic-success|quality-assessment|export)\b/i;
  const retiredDetails =
    /\b(aruco|openlqm|nfiq2?|afis|wsq|ansi\/nist|1000\s*(?:dpi|ppi))\b|contactless capture|four fingers together/i;
  for (const file of files) {
    assert.doesNotMatch(file, retiredPaths);
    if (!/\.(html|js|css|json|xml|svg|txt)$/.test(file)) continue;
    const text = await readFile(new URL(file, output), "utf8");
    for (const pattern of [retiredPaths, retiredDetails]) {
      const match = text.match(pattern);
      assert.ok(
        !match,
        `Review public product detail "${match?.[0]}" in ${file}`,
      );
    }
  }
});

test("retired product imagery, exported records and source maps are absent", () => {
  const retiredImages =
    /\/(contactless-capture|field|field-capture|spufo-devices|About_Image|HeroMockup|MoreMockup|ruler_recognition)\./i;
  assert.deepEqual(
    files.filter(
      (file) => retiredImages.test(file) || /\.(?:map|nist)$/i.test(file),
    ),
    [],
  );
});
