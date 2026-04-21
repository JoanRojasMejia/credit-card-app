import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

export default function Settings() {
  return (
    <main className="max-w-md mx-auto px-4 py-6">
      <h1 className="text-xl font-medium mb-6">Ajustes</h1>

      <div className="flex flex-col gap-3">
        <Card>
          <CardHeader className="p-4">
            <CardTitle className="text-sm">Cuenta</CardTitle>
            <CardDescription>
              Próximamente: login con Supabase para sincronizar entre dispositivos.
            </CardDescription>
          </CardHeader>
        </Card>

        <Separator />

        <Card>
          <CardHeader className="p-4">
            <CardTitle className="text-sm">Alertas</CardTitle>
            <CardDescription>
              Próximamente: recibe notificaciones antes del vencimiento de cada tarjeta.
            </CardDescription>
          </CardHeader>
        </Card>

        <Separator />

        <Card>
          <CardHeader className="p-4">
            <CardTitle className="text-sm">Datos</CardTitle>
            <CardDescription>
              Tus datos se guardan localmente en este dispositivo por ahora.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </main>
  )
}
