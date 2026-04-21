import { useCards } from '@/hooks/useCards'
import { useDates } from '@/hooks/useDates'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export default function Home() {
  const { cards } = useCards()
  const { todayRanking } = useDates(cards)

  const best = todayRanking[0]

  return (
    <main className="max-w-md mx-auto px-4 py-6">

      {/* Saludo */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-sm text-muted-foreground">Hola,</p>
          <h1 className="text-xl font-medium">¿Qué tarjeta uso hoy?</h1>
        </div>
      </div>

      {cards.length === 0 ? (
        <div className="text-center py-16 text-muted-foreground">
          <p className="mb-4">Aún no tienes tarjetas configuradas.</p>
          <Button variant="link" asChild>
            <Link to="/cards/new">Agregar primera tarjeta →</Link>
          </Button>
        </div>
      ) : (
        <>
          {/* Tarjeta recomendada */}
          {best && (
            <div
              className="rounded-2xl p-5 mb-6 text-white"
              style={{ background: best.card.color || '#26215C' }}
            >
              <p className="text-xs opacity-60 uppercase tracking-widest mb-1">Recomendada</p>
              <h2 className="text-lg font-medium">{best.card.name}</h2>
              <p className="text-sm opacity-70 mb-3">
                Corte día {best.card.cutOffDay} · Pago{' '}
                {best.card.paymentType === 'fixed-day'
                  ? `día ${best.card.fixedPaymentDay}`
                  : `${best.card.daysAfterCutOff} días después`}
              </p>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-3xl font-medium leading-none">{best.creditDays}</p>
                  <p className="text-xs opacity-60">días de crédito gratis</p>
                </div>
                <p className="text-sm opacity-80">
                  Pagarías el {format(best.payment, "d 'de' MMMM", { locale: es })}
                </p>
              </div>
            </div>
          )}

          {/* Lista de todas las tarjetas */}
          <p className="text-xs text-muted-foreground uppercase tracking-widest mb-3">
            Tus tarjetas
          </p>
          <div className="flex flex-col gap-3 mb-6">
            {todayRanking.map((result) => (
              <Card key={result.card.id}>
                <CardContent className="p-4 flex items-center gap-3">
                  <div
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ background: result.card.color }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{result.card.name}</p>
                    <p className="text-xs text-muted-foreground">
                      Corte en {result.creditDays} días · Paga el{' '}
                      {format(result.payment, 'd MMM', { locale: es })}
                    </p>
                  </div>
                  <span className="text-sm font-medium text-muted-foreground flex-shrink-0">
                    {result.creditDays}d
                  </span>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}

      {/* Calculadora CTA */}
      <Button variant="outline" className="w-full justify-between" asChild>
        <Link to="/calculator">
          <div className="text-left">
            <p className="font-medium text-sm">Calculadora</p>
            <p className="text-xs text-muted-foreground">¿Si compro hoy, cuándo pago?</p>
          </div>
          <span className="text-lg">›</span>
        </Link>
      </Button>
    </main>
  )
}
