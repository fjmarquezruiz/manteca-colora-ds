import { ColumnsFooter, FooterPage } from "./page-parts"

/** Plantilla de pie oscuro: el pie en columnas, oscuro también en modo claro. */
export default function FooterDarkTemplate() {
  return <FooterPage title="Pie oscuro" footer={<ColumnsFooter className="dark" />} />
}
