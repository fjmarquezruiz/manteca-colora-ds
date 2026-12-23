import * as React from "react"
import { IconCalendar, IconSearch, IconCopy, IconX } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Alert } from "@/components/ui/alert"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Field, FieldCounter, FieldDescription, FieldFooter, FieldMessage } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { InputGroup, InputGroupButton, InputGroupInput, InputGroupText } from "@/components/ui/input-group"
import { Label } from "@/components/ui/label"
import { Link } from "@/components/ui/link"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Toast, ToastProvider, ToastViewport } from "@/components/ui/toast"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

/** Página de prueba de los P1. `?p1` la muestra; `&open=select|menu|popover|tooltip|dialog|alert|toast` abre una capa. */
export default function AppP1() {
  const open = new URLSearchParams(location.search).get("open")
  const is = (k: string) => open === k || undefined
  const [toast, setToast] = React.useState(open === "toast")
  return (
    <TooltipProvider>
      <ToastProvider>
        <main className="grid max-w-5xl gap-8 p-6 md:grid-cols-2">
          <section className="flex flex-col items-start gap-4">
            <div className="flex gap-4"><Label>Nombre</Label><Label optional>Teléfono</Label></div>
            <Separator>o</Separator>
            <div className="flex gap-4"><Link href="#">Ver detalles</Link><Link href="#" variant="neutral">Ayuda</Link><Link href="#" variant="danger">Eliminar cuenta</Link><Spinner /></div>
            <AvatarGroup><Avatar><AvatarFallback>AG</AvatarFallback></Avatar><Avatar><AvatarFallback>JM</AvatarFallback></Avatar></AvatarGroup>
            <Field className="w-80">
              <Label htmlFor="n">Nombre</Label>
              <FieldDescription id="nd">Como en tu DNI</FieldDescription>
              <Input id="n" aria-invalid aria-describedby="nd ne" />
              <FieldMessage id="ne">Escribe tu nombre</FieldMessage>
            </Field>
            <InputGroup className="w-80"><IconSearch aria-hidden /><InputGroupInput placeholder="Buscar…" aria-label="Buscar" /></InputGroup>
            <InputGroup className="w-80"><InputGroupText>https://</InputGroupText><InputGroupInput defaultValue="manteca" aria-label="Web" /><Button variant="ghost" size="field-md">Copiar</Button></InputGroup>
            {(["sm", "md", "lg"] as const).map((s) => (
              <InputGroup key={s} size={s} className="w-80">
                <IconSearch aria-hidden />
                <InputGroupInput defaultValue="manteca" aria-label={`Dos acciones ${s}`} />
                <InputGroupButton aria-label="Copiar"><IconCopy aria-hidden /></InputGroupButton>
                <InputGroupButton aria-label="Borrar"><IconX aria-hidden /></InputGroupButton>
              </InputGroup>
            ))}
            <InputGroup className="w-80"><InputGroupInput defaultValue="manteca" aria-label="Una acción" /><InputGroupButton aria-label="Borrar"><IconX aria-hidden /></InputGroupButton></InputGroup>
            {(["success", "warning", "error"] as const).map((s) => (
              <InputGroup key={s} status={s} className="w-80"><IconCalendar aria-hidden /><InputGroupInput defaultValue={s} aria-label={s} /></InputGroup>
            ))}
            <InputGroup className="w-80"><InputGroupInput readOnly defaultValue="solo lectura" aria-label="solo lectura" /><IconCalendar aria-hidden /></InputGroup>
            {[0, 214].map((n) => (
              <Field key={n} className="w-80">
                <Label htmlFor={`c${n}`}>Comentario</Label>
                <Textarea id={`c${n}`} aria-describedby={`m${n} k${n}`} aria-invalid={n > 200 || undefined} />
                <FieldFooter>
                  {n > 200 && <FieldMessage id={`m${n}`}>Acorta el texto</FieldMessage>}
                  <FieldCounter id={`k${n}`} current={n} max={200} />
                </FieldFooter>
              </Field>
            ))}
            <div className="flex items-center gap-3">
              <Checkbox defaultChecked aria-label="a" /><Checkbox checked="indeterminate" aria-label="b" /><Checkbox aria-label="c" /><Checkbox disabled defaultChecked aria-label="d" /><Checkbox size="sm" defaultChecked aria-label="e" />
              <Switch defaultChecked aria-label="f" /><Switch aria-label="g" /><Switch disabled aria-label="h" /><Switch size="sm" defaultChecked aria-label="i" />
            </div>
            <RadioGroup defaultValue="a" aria-label="Envío" className="flex gap-3"><RadioGroupItem value="a" aria-label="a" /><RadioGroupItem value="b" aria-label="b" /><RadioGroupItem value="c" size="sm" aria-label="c" /></RadioGroup>
            <Select open={is("select")} defaultValue="es">
              <SelectTrigger className="w-80" aria-label="País"><SelectValue placeholder="Elige un país" /></SelectTrigger>
              <SelectContent><SelectItem value="es">España</SelectItem><SelectItem value="pt">Portugal</SelectItem></SelectContent>
            </Select>
            <div className="flex gap-3">
              <DropdownMenu open={is("menu")}>
                <DropdownMenuTrigger asChild><Button variant="secondary">Menú</Button></DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuLabel>Mi cuenta</DropdownMenuLabel>
                  <DropdownMenuItem>Ajustes<DropdownMenuShortcut>⌘,</DropdownMenuShortcut></DropdownMenuItem>
                  <DropdownMenuCheckboxItem checked>Avisos</DropdownMenuCheckboxItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="destructive">Cerrar sesión</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <Popover open={is("popover")}><PopoverTrigger asChild><Button variant="secondary">Popover</Button></PopoverTrigger><PopoverContent size="sm" aria-label="Dimensiones"><p className="text-sm font-bold">Dimensiones</p><p className="text-sm">Ajusta el tamaño.</p></PopoverContent></Popover>
              <Tooltip open={is("tooltip")}><TooltipTrigger asChild><Button variant="secondary">Tooltip</Button></TooltipTrigger><TooltipContent>Guardar cambios</TooltipContent></Tooltip>
            </div>
          </section>
          <section className="flex flex-col items-start gap-4">
            <Card className="w-80" variant="elevated"><CardHeader><CardTitle>Título</CardTitle><CardDescription>Descripción breve.</CardDescription></CardHeader><CardContent>Contenido.</CardContent><CardFooter><Button size="sm">Guardar</Button><Button size="sm" variant="ghost">Cancelar</Button></CardFooter></Card>
            {(["default", "line"] as const).map((v) => (
              <Tabs key={v} variant={v} defaultValue="a"><TabsList><TabsTrigger value="a">Cuenta</TabsTrigger><TabsTrigger value="b">Seguridad</TabsTrigger><TabsTrigger value="c" disabled>Avisos</TabsTrigger></TabsList><TabsContent value="a">Contenido.</TabsContent></Tabs>
            ))}
            {(["default", "info", "success", "warning", "danger"] as const).map((v) => (
              <Alert key={v} variant={v} title={`Aviso ${v}`} onClose={v === "warning" ? () => {} : undefined}>Explica qué ha pasado.</Alert>
            ))}
            <div className="flex gap-3">
              <Dialog open={is("dialog")}><DialogTrigger asChild><Button>Dialog</Button></DialogTrigger><DialogContent><DialogTitle>Editar perfil</DialogTitle><DialogDescription>Cambia tus datos.</DialogDescription><Input aria-label="Nombre" /><DialogFooter><Button size="sm" variant="secondary">Cancelar</Button><Button size="sm">Guardar</Button></DialogFooter></DialogContent></Dialog>
              <AlertDialog open={is("alert")}><AlertDialogTrigger asChild><Button variant="destructive">Eliminar</Button></AlertDialogTrigger><AlertDialogContent><AlertDialogTitle>¿Eliminar el proyecto?</AlertDialogTitle><AlertDialogDescription>No se puede deshacer.</AlertDialogDescription><AlertDialogFooter><AlertDialogCancel /><AlertDialogAction variant="destructive">Eliminar proyecto</AlertDialogAction></AlertDialogFooter></AlertDialogContent></AlertDialog>
              <Button variant="secondary" onClick={() => setToast(true)}>Toast</Button>
            </div>
          </section>
        </main>
        <Toast open={toast} onOpenChange={setToast} variant="success" title="Cambios guardados" description="Tu perfil está actualizado." action={{ label: "Deshacer", altText: "Deshacer el cambio", onClick: () => {} }} />
        <ToastViewport />
      </ToastProvider>
    </TooltipProvider>
  )
}
