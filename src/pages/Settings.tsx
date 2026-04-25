import { Monitor, Moon, Sun } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { useTheme } from '@/hooks/useTheme'
import type { ThemeMode } from '@/store/themeStore'
import { cn } from '@/lib/utils'

const THEME_OPTIONS: { value: ThemeMode; label: string; Icon: typeof Sun }[] = [
  { value: 'light', label: 'Claro', Icon: Sun },
  { value: 'dark', label: 'Oscuro', Icon: Moon },
  { value: 'system', label: 'Sistema', Icon: Monitor },
]

export default function Settings() {
  const { mode, setMode } = useTheme()

  return (
    <main className="max-w-md mx-auto px-4 py-6">
      <h1 className="text-xl font-medium mb-6">Ajustes</h1>

      <div className="flex flex-col gap-3">
        {/* Apariencia */}
        <Card>
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-sm">Apariencia</CardTitle>
            <CardDescription>Elige el tema de la aplicación.</CardDescription>
          </CardHeader>
          <CardContent className="p-4 pt-2">
            <div
              role="radiogroup"
              aria-label="Tema"
              className="grid grid-cols-3 gap-2 rounded-lg bg-muted p-1"
            >
              {THEME_OPTIONS.map(({ value, label, Icon }) => {
                const active = mode === value
                return (
                  <button
                    key={value}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setMode(value)}
                    className={cn(
                      'flex flex-col items-center gap-1 rounded-md py-2 px-3 text-xs font-medium transition',
                      active
                        ? 'bg-background text-foreground shadow-sm'
                        : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </button>
                )
              })}
            </div>
          </CardContent>
        </Card>

        <Separator />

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
