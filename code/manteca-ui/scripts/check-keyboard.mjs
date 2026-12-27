/**
 * Recorre con el teclado las demos de overlays, menús y controles de formulario: apertura, foco dentro,
 * Escape, devolución del foco, flechas y valor que se envía con el formulario. Necesita la compilación (`npm run build`).
 * CHROMIUM_PATH indica un navegador ya instalado.
 */
import { chromium } from "playwright-core"
import { preview } from "vite"

const server = await preview({ preview: { port: 0 }, logLevel: "error" })
const base = server.resolvedUrls.local[0]
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
const failures = []
let total = 0

/** Espera a que la condición se cumpla en la página; si no, anota el fallo. */
async function expect(page, what, condition, arg) {
  const ok = await page.waitForFunction(condition, arg, { timeout: 2000 }).then(() => true, () => false)
  if (!ok) throw new Error(what)
}
const focusIn = (page, selector, what) => expect(page, what, (s) => document.activeElement?.closest(s), selector)
const focusOn = async (page, locator, what) => expect(page, what, (e) => document.activeElement === e, await locator.elementHandle())
const gone = (page, selector, what) => expect(page, what, (s) => !document.querySelector(s), selector)

async function test(demo, name, run) {
  total++
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" })
  const page = await context.newPage()
  page.setDefaultTimeout(5000)
  try {
    await page.goto(`${base}?c=${demo}`, { waitUntil: "networkidle" })
    await run(page)
  } catch (error) {
    failures.push(`${demo}: ${name}: ${error.message.split("\n")[0]}`)
  }
  await context.close()
}

/** Abrir con `key`, foco dentro, Escape cierra y el foco vuelve al disparador. */
function overlay(demo, triggerSelector, content, { key = "Enter" } = {}) {
  return test(demo, "abre, atrapa el foco y lo devuelve", async (page) => {
    const trigger = page.locator(triggerSelector).first()
    await trigger.focus()
    await page.keyboard.press(key)
    await focusIn(page, content, "al abrir, el foco no entra en el panel")
    await page.keyboard.press("Escape")
    await gone(page, content, "Escape no cierra")
    await focusOn(page, trigger, "al cerrar, el foco no vuelve al disparador")
  })
}

const dialog = "[role=dialog]"
await overlay("dialog", "[aria-haspopup=dialog]", dialog)
await overlay("alert-dialog", "[aria-haspopup=dialog]", "[role=alertdialog]")
await overlay("sheet", "[aria-haspopup=dialog]", dialog)
await overlay("drawer", "[aria-haspopup=dialog]", dialog)
await overlay("popover", "[aria-haspopup=dialog]", dialog)
await overlay("date-picker", "[data-slot=date-picker][aria-haspopup=dialog]", dialog)
await overlay("time-picker", "[aria-haspopup=dialog]", dialog)
await overlay("notification-center", "[data-slot=notification-center]", dialog)
await overlay("combobox", "[role=combobox]", dialog)
await overlay("multi-select", "[role=combobox]", dialog)
await overlay("dropdown-menu", "[aria-haspopup=menu]", "[role=menu]")
await overlay("user-menu", "[data-slot=user-menu]", "[role=menu]")
await overlay("menubar", "[aria-haspopup=menu]", "[role=menu]")
await overlay("select", "button[role=combobox]", "[role=listbox]")

await test("dialog", "Tab no sale del diálogo", async (page) => {
  await page.locator("[aria-haspopup=dialog]").first().press("Enter")
  await focusIn(page, dialog, "no abre")
  for (let i = 0; i < 8; i++) {
    await page.keyboard.press("Tab")
    await focusIn(page, dialog, `tras ${i + 1} tabuladores el foco sale`)
  }
})

await test("user-menu", "las flechas recorren el menú", async (page) => {
  await page.locator("[data-slot=user-menu]").first().press("Enter")
  await focusIn(page, "[role=menuitem]", "no enfoca el primer elemento")
  const first = await page.evaluateHandle(() => document.activeElement)
  await page.keyboard.press("ArrowDown")
  await expect(page, "flecha abajo no avanza", (e) => document.activeElement !== e && document.activeElement?.closest("[role=menu]"), first)
})

await test("tabs", "las flechas cambian de pestaña", async (page) => {
  const tabs = page.locator("[role=tablist]").first().locator("[role=tab]")
  await tabs.first().focus()
  await page.keyboard.press("ArrowRight")
  await focusOn(page, tabs.nth(1), "flecha derecha no mueve el foco")
  await expect(page, "la pestaña no se selecciona", (e) => e.getAttribute("aria-selected") === "true", await tabs.nth(1).elementHandle())
})

await test("radio-group", "las flechas mueven el foco", async (page) => {
  const radios = page.locator("[role=radiogroup]").first().locator("[role=radio]")
  await radios.first().focus()
  await page.keyboard.press("ArrowDown")
  await focusOn(page, radios.nth(1), "flecha abajo no avanza")
})

for (const role of ["checkbox", "switch"])
  await test(role, "Espacio cambia el valor", async (page) => {
    const control = page.locator(`[data-slot=${role}]:not(:disabled), [role=${role}]:not(:disabled)`).first()
    const before = await control.getAttribute("aria-checked")
    await control.press("Space")
    await expect(page, "no cambia", ([e, v]) => e.getAttribute("aria-checked") !== v, [await control.elementHandle(), before])
  })

await test("accordion", "Enter abre la sección", async (page) => {
  const trigger = page.locator("button[aria-expanded=false]").first()
  const handle = await trigger.elementHandle()
  await trigger.press("Enter")
  await expect(page, "no se abre", (e) => e.getAttribute("aria-expanded") === "true", handle)
})

/** Valores que enviaría un formulario con los controles de la demo que llevan `name`. */
const sends = (page, name, values) =>
  expect(page, `«${name}» no envía ${values}`, ([n, v]) => [...document.querySelectorAll(`[name="${n}"]`)].map((e) => e.value).join() === v, [name, values])

await test("combobox", "envía su valor", (page) => sends(page, "ciudad", "madrid"))
await test("date-picker", "envía la fecha y el intervalo", async (page) => {
  await sends(page, "entrega", "2026-12-17")
  await sends(page, "estancia", "2026-12-15,2026-12-19")
})
await test("number-input", "envía el número sin formato y se puede vaciar", async (page) => {
  await sends(page, "importe", "1234.5")
  const amount = page.getByRole("spinbutton", { name: "Puede ir vacío" })
  await sends(page, "descuento", "")
  await amount.fill("2,5")
  await amount.press("Tab")
  await sends(page, "descuento", "2.5")
  await amount.fill("")
  await amount.press("Tab")
  await sends(page, "descuento", "")
})
await test("search-field", "Enter busca sin crear un formulario", async (page) => {
  await expect(page, "crea un formulario", () => !document.querySelector("form"))
  await page.getByRole("searchbox", { name: "Buscar md" }).fill("pan")
  await page.keyboard.press("Enter")
  await expect(page, "Enter no busca", () => document.querySelector("output").textContent === "pan")
})

await browser.close()
await server.close()

for (const f of failures) console.error(`✗ ${f}`)
console.log(failures.length ? `${failures.length} fallos en ${total} pruebas de teclado.` : `${total} pruebas de teclado correctas.`)
process.exit(failures.length ? 1 : 0)
