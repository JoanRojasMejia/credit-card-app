import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { useCards } from '@/hooks/useCards'
import { useDates } from '@/hooks/useDates'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function Calculator() {
  const { cards } = useCards()
  const {
    selectedDate,
    setSelectedDate,
    selectedCard,
    setSelectedCard,
    calculationResult,
  } = useDates(cards)

  return (
    <main className="max-w-md mx-auto px-4 py-6">
      <h1 className="text-xl font-medium mb-1">Calculadora</h1>
      <p className="text-sm text-muted-foreground mb-6">
        Selecciona una tarjeta y una fecha para saber cuándo pagarías.
      </p>

      {/* Selector de tarjeta */}
      <div className="mb-4">
        <Label className="text-xs uppercase tracking-widest block mb-2">Tarjeta</Label>
        <div className="flex flex-col gap-2">
          {cards.map((card) => (
            <Button
              key={card.id}
              variant={selectedCard?.id === card.id ? 'default' : 'outline'}
              className="justify-start gap-3"
              onClick={() => setSelectedCard(card)}
            >
              <div
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{ background: card.color }}
              />
              {card.name}
            </Button>
          ))}
        </div>
      </div>

      {/* Selector de fecha */}
      <div className="mb-6">
        <Label htmlFor="purchase-date" className="text-xs uppercase tracking-widest block mb-2">
          Fecha de compra
        </Label>
        <Input
          id="purchase-date"
          type="date"
          value={format(selectedDate, 'yyyy-MM-dd')}
          onChange={(e) => setSelectedDate(new Date(e.target.value + 'T12:00:00'))}
        />
      </div>

      {/* Resultado */}
      {calculationResult && (
        <div
          className="rounded-2xl p-5"
          style={{ background: calculationResult.card.color || '#26215C' }}
        >
          <p className="text-xs text-white opacity-60 uppercase tracking-widest mb-4">
            Resultado
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-white opacity-60 text-xs mb-1">Fecha de corte</p>
              <p className="text-white font-medium">
                {format(calculationResult.cutOff, "d 'de' MMMM", { locale: es })}
              </p>
            </div>
            <div>
              <p className="text-white opacity-60 text-xs mb-1">Fecha de pago</p>
              <p className="text-white font-medium">
                {format(calculationResult.payment, "d 'de' MMMM", { locale: es })}
              </p>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-white/20">
            <p className="text-white opacity-60 text-xs mb-1">Días de crédito gratis</p>
            <p className="text-white text-3xl font-medium">
              {calculationResult.creditDays} días
            </p>
          </div>
        </div>
      )}

      {cards.length === 0 && (
        <p className="text-center text-muted-foreground text-sm py-8">
          Primero agrega una tarjeta desde el menú de configuración.
        </p>
      )}
    </main>
  )
}
