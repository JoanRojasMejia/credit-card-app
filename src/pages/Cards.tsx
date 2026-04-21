import { Link } from 'react-router-dom'
import { useCards } from '@/hooks/useCards'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export default function Cards() {
  const { cards, deleteCard } = useCards()

  return (
    <main className="max-w-md mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-medium">Mis tarjetas</h1>
        <Button variant="ghost" size="sm" asChild>
          <Link to="/cards/new">+ Agregar</Link>
        </Button>
      </div>

      {cards.length === 0 ? (
        <p className="text-muted-foreground text-sm text-center py-12">
          No tienes tarjetas aún.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {cards.map((card) => (
            <Card key={card.id}>
              <CardContent className="p-4 flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-lg flex-shrink-0"
                  style={{
                    background: card.color + '22',
                    border: `2px solid ${card.color}`,
                  }}
                />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm">{card.name}</p>
                  <p className="text-xs text-muted-foreground">
                    Corte día {card.cutOffDay} ·{' '}
                    {card.paymentType === 'fixed-day'
                      ? `Pago día ${card.fixedPaymentDay}`
                      : `Paga ${card.daysAfterCutOff} días después`}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-destructive hover:text-destructive"
                  onClick={() => deleteCard(card.id)}
                >
                  Eliminar
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </main>
  )
}
