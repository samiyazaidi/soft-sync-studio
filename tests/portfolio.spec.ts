import { test, expect } from "@playwright/test";
import { safeDestination } from "../src/lib/placeholders";

test("rejects unsafe external destinations", () => {
  for (const input of [null, "", "[PROFILE_URL]", "javascript:alert(1)", "data:text/html,test", "//example.com", "http://example.com"]) {
    expect(safeDestination(input)).toBeNull();
  }
  expect(safeDestination("tel:+918791630128")).toBe("tel:+918791630128");
  expect(safeDestination("mailto:hello@example.com")).toBe("mailto:hello@example.com");
});

test("keeps the section order and studio header controls", async ({ page }) => {
  await page.goto("/");
  const main = page.locator("main");
  const sectionIds = await main.locator("section").evaluateAll((sections) =>
    sections.map((section) => section.id).filter((id) => ["home", "services", "projects", "skills", "process", "faq", "contact"].includes(id)),
  );
  expect(sectionIds).toEqual(["home", "services", "projects", "skills", "process", "faq", "contact"]);
  await expect(page.getByRole("button", { name: "Get in touch" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Download CV/ })).toHaveCount(0);
  await expect(page.locator('a[href*="github.com"], a[href*="linkedin.com"]')).toHaveCount(0);
  await expect(page.locator("#education, #experience")).toHaveCount(0);
});

test("never prints the phone number but links to the dialer", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("body")).not.toContainText("8791630128");
  expect(await page.locator('a[href^="tel:"]').count()).toBeGreaterThan(0);
});

test("shows services, project cards and contact form", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#services article")).toHaveCount(16);
  await expect(page.getByTestId("project-carousel").locator("article")).toHaveCount(5);
  await expect(page.getByLabel("Your name")).toBeVisible();
  await expect(page.getByLabel("Your email")).toBeVisible();
  await expect(page.getByLabel("Subject")).toBeVisible();
  await expect(page.getByLabel("Message")).toBeVisible();
});

test("contact form exposes the required fields without prefilled placeholder data", async ({ page }) => {
  await page.goto("/");
  const form = page.locator("#contact form");
  for (const field of ["Your name", "Your email", "Subject", "Message"]) {
    await expect(form.getByLabel(field)).toBeVisible();
  }
  await expect(form.getByLabel("Your name")).toHaveValue("");
  await expect(form.getByLabel("Subject")).toHaveValue("");
  await expect(form.getByLabel("Message")).toHaveValue("");
});

test("responsive layout does not create page-level horizontal overflow", async ({ page }) => {
  for (const viewport of [
    { width: 1440, height: 1000 },
    { width: 1024, height: 900 },
    { width: 768, height: 1024 },
    { width: 390, height: 844 },
    { width: 320, height: 740 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto("/");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    expect(overflow, `Page overflow at ${viewport.width}px`).toBe(false);
  }
});
