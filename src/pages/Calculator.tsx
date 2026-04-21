import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { useCards } from '@/hooks/useCards'
import { useDates } from '@/hooks/useDates'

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
      <h1 className="text-xl font-medium text-gray-900 mb-1">Calculadora</h1>
      <p className="text-sm text-gray-400 mb-6">
        Selecciona una tarjeta y una fecha para saber cuándo pagarías.
      </p>

      {/* Selector de tarjeta */}
      <div className="mb-4">
        <label className="text-xs text-gray-400 uppercase tracking-widest block mb-2">
          Tarjeta
        </label>
        <div className="flex flex-col gap-2">
          {cards.map((card) => (
            <button
              key={card.id}
              onClick={() => setSelectedCard(card)}
              className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-colors ${
                selectedCard?.id === card.id
                  ? 'border-brand-400 bg-brand-50'
                  : 'border-gray-100 bg-white'
              }`}
            >
              <div
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{ background: card.color }}
              />
              <span className="text-sm font-medium text-gray-900">{card.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Selector de fecha */}
      <div className="mb-6">
        <label className="text-xs text-gray-400 uppercase tracking-widest block mb-2">
          Fecha de compra
        </label>
        <input
          type="date"
          value={format(selectedDate, 'yyyy-MM-dd')}
          onChange={(e) => setSelectedDate(new Date(e.target.value + 'T12:00:00'))}
          className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-brand-400"
        />
      </div>

      {/* Resultado */}
      {calculationResult && (
        <div className="rounded-2xl p-5" style={{ background: calculationResult.card.color || '#26215C' }}>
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
        <p className="text-center text-gray-400 text-sm py-8">
          Primero agrega una tarjeta desde el menú de configuración.
        </p>
      )}
    </main>
  )
}
