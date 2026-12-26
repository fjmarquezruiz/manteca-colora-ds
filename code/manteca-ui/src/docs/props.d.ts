declare module "virtual:props" {
  const props: Record<string, { name: string; props: { name: string; type: string; default: string; required: boolean; description: string }[] }[]>
  export default props
}
