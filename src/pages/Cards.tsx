import { Link } from 'react-router-dom'
import { useCards } from '@/hooks/useCards'

export default function Cards() {
  const { cards, deleteCard } = useCards()

  return (
    <main className="max-w-md mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-medium text-gray-900">Mis tarjetas</h1>
        <Link
          to="/cards/new"
          className="text-sm text-brand-600 font-medium hover:underline"
        >
          + Agregar
        </Link>
      </div>

      {cards.length === 0 ? (
        <p className="text-gray-400 text-sm text-center py-12">
          No tienes tarjetas aún.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {cards.map((card) => (
            <div
              key={card.id}
              className="bg-white rounded-xl border border-gray-100 p-4 flex items-center gap-3"
            >
              <div
                className="w-10 h-10 rounded-lg flex-shrink-0"
                style={{ background: card.color + '22', border: `2px solid ${card.color}` }}
              />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 text-sm">{card.name}</p>
                <p className="text-xs text-gray-400">
                  Corte día {card.cutOffDay} ·{' '}
                  {card.paymentType === 'fixed-day'
                    ? `Pago día ${card.fixedPaymentDay}`
                    : `Paga ${card.daysAfterCutOff} días después`}
                </p>
              </div>
              <button
                onClick={() => deleteCard(card.id)}
                className="text-xs text-red-400 hover:text-red-600 px-2 py-1"
              >
                Eliminar
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}
