import { ColumnsFooter, FooterPage } from "./page-parts"

/** Plantilla de pie en columnas: marca con redes y tres grupos de enlaces. */
export default function FooterColumnsTemplate() {
  return <FooterPage title="Pie en columnas" footer={<ColumnsFooter />} />
}
