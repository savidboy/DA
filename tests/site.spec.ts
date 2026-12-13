import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { domain, phone } from "../src/data/business";
import { products } from "../src/data/products";
const routes = [
  "/",
  ...[
    "desayunos-sorpresa",
    "flores-a-domicilio",
    "flores-para-aniversario",
    "flores-para-condolencias",
    "flores-para-cumpleanos",
    "ramos-de-novia",
    "ramos-de-rosas",
  ].map((s) => `/${s}-medellin.html`),
];
for (const route of routes)
  test(route, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    expect((await page.goto(route))?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("[rel=canonical]")).toHaveAttribute(
      "href",
      domain + route,
    );
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(390);
    await page.evaluate(() =>
      Promise.all(
        [...document.images]
          .filter((i) => i.src)
          .map((i) => {
            i.loading = "eager";
            return i.decode();
          }),
      ),
    );
    const anchors = await page.evaluate(() =>
      Array.from(document.links, (a) => a.href),
    );
    for (const href of anchors) {
      const url = new URL(href);
      if (
        url.origin === new URL(page.url()).origin &&
        !url.pathname.endsWith(".webp")
      ) {
        expect(routes).toContain(url.pathname);
        if (url.hash)
          expect([
            "#contenido",
            "#catalogo",
            "#ocasiones",
            "#nosotros",
            "#pasos",
            "#faq",
          ]).toContain(url.hash);
      }
      if (url.hostname === "wa.me") expect(url.pathname).toBe("/" + phone);
    }
    const products = page.locator(
      route === "/" ? ".card-cta" : ".lp-galeria .grid a",
    );
    expect(await products.count()).toBeGreaterThanOrEqual(4);
    for (const a of await products.all())
      expect(
        new URL((await a.getAttribute("href"))!).searchParams.get("text"),
      ).toContain("ref.");
    expect(errors).toEqual([]);
    const audit = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(
      audit.violations.map((v) => [
        v.id,
        v.nodes[0].target,
        v.nodes[0].failureSummary,
      ]),
    ).toEqual([]);
  });
test("404", async ({ page }) => {
  expect((await page.goto("/no-existe"))?.status()).toBe(404);
  await expect(page.locator("h1")).toContainText("No encontramos");
});
test("menú", async ({ page }) => {
  await page.goto("/");
  const toggle = page.locator("#nav-toggle");
  await toggle.press("Enter");
  await page.keyboard.press("Tab");
  await expect(page.locator("#nav-menu a").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
});
test("categorías, historial y visor", async ({ page }) => {
  await page.goto(routes[1]);
  await page.getByText("Ver galería").click();
  const cards = page.locator(".galeria-card:visible");
  await expect(cards).toHaveCount(1);
  await page.locator("[data-filter=cajas]").click();
  await page.reload();
  await expect(cards.first()).toHaveAttribute("data-slug", "gerberas-en-caja");
  await page.goBack();
  await expect(cards.first()).toHaveAttribute("data-slug", "desayuno-sorpresa");
  await page.goForward();
  await page.locator("[data-filter=todos]").click();
  const trigger = page.locator(".galeria-img-wrap").first();
  await trigger.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("#lightbox-wa-btn")).toHaveAttribute(
    "href",
    /gerberas-en-caja/,
  );
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await page.goto("/?producto=combo-panda");
  await expect(page.locator("#lightbox-title")).toContainText("panda");
});
test("portada: abrir un ramo desde otro filtro y volver", async ({ page }) => {
  await page.goto("/?categoria=cajas");
  const bouquet = page.locator('[data-preview="bouquet-blanco-rosa"]');
  await bouquet.click();
  await expect(page.locator("#lightbox-title")).toHaveText(
    "Bouquet blanco y rosa",
  );
  await page.keyboard.press("Escape");
  await expect(bouquet).toBeFocused();
  await expect(page.locator(".galeria-filtro.active")).toHaveText("Cajas");
});
test("sin JavaScript", async ({ browser, baseURL }) => {
  const page = await browser.newPage({
    baseURL,
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  await page.goto("/");
  await expect(page.locator(".card-cta")).toHaveCount(
    products.filter((p) => p.disponible).length,
  );
  await expect(page.locator("#nav-menu a").first()).toBeVisible();
  await page.close();
});
for (const [width, height] of [
  [320, 568],
  [360, 800],
  [390, 844],
  [430, 932],
  [768, 1024],
  [1024, 768],
  [1366, 768],
  [1440, 900],
  [1920, 1080],
])
  test(`vista ${width}`, async ({ page }, info) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    if (width === 390)
      expect(
        (await page.locator(".galeria-card").first().boundingBox())!.y,
      ).toBeLessThan(height * 2);
    await page.evaluate(() =>
      Promise.all(
        [...document.images]
          .filter((i) => i.src)
          .map((i) => {
            i.loading = "eager";
            return i.decode();
          }),
      ),
    );
    await page.screenshot({
      path: info.outputPath(`${width}.png`),
      fullPage: true,
    });
  });
