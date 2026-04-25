import { useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useCards } from '@/hooks/useCards'
import { useDates } from '@/hooks/useDates'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { Link } from 'react-router-dom'
import { CalendarDays, ChevronRight, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  Sheet,
  SheetBody,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { CreditCard } from '@/components/shared-assets/credit-card/credit-card'
import type { Card as CardType } from '@/store/cardsStore'
import type { CalculationResult } from '@/lib/dates'
import { daysUntilCutOff } from '@/lib/dates'

function useContainerWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [width, setWidth] = useState(0)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => setWidth(el.offsetWidth)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return [ref, width] as const
}

export default function Home() {
  const { cards } = useCards()
  const { todayRanking } = useDates(cards)
  const [cardContainerRef, cardContainerWidth] = useContainerWidth<HTMLDivElement>()
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(0)
  const [detailCard, setDetailCard] = useState<CalculationResult | null>(null)

  const activeCard = todayRanking[activeIndex] ?? todayRanking[0]

  function goTo(index: number) {
    setDirection(index > activeIndex ? 1 : -1)
    setActiveIndex(index)
  }

  function handleDragEnd(_: unknown, info: { offset: { x: number } }) {
    if (info.offset.x < -50 && activeIndex < todayRanking.length - 1) {
      goTo(activeIndex + 1)
    } else if (info.offset.x > 50 && activeIndex > 0) {
      goTo(activeIndex - 1)
    }
  }

  return (
    <main className="max-w-md mx-auto px-4 py-6">
      {cards.length === 0 ? (
        <div className="text-center py-16 text-muted-foreground">
          <p className="mb-4">Aún no tienes tarjetas configuradas.</p>
          <Button variant="link" asChild>
            <Link to="/cards/new">Agregar primera tarjeta →</Link>
          </Button>
        </div>
      ) : (
        <>
          {/* Saludo */}
          <div className="mb-6">
            <p className="text-sm text-muted-foreground">Hola,</p>
            <h1 className="text-xl font-medium">¿Qué tarjeta uso hoy?</h1>
          </div>

          {/* Recomendada */}
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">
            Recomendada para ti
          </p>

          {/* Carousel */}
          <div ref={cardContainerRef} className="w-full overflow-hidden touch-pan-y mb-3">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={activeIndex}
                custom={direction}
                variants={{
                  enter: (dir: number) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0 }),
                  center: { x: 0, opacity: 1 },
                  exit: (dir: number) => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.1}
                onDragEnd={handleDragEnd}
              >
                {cardContainerWidth > 0 && activeCard && (
                  <CreditCard
                    company={activeCard.card.name}
                    cardNumber={
                      activeCard.card.lastFourDigits
                        ? `•••• •••• •••• ${activeCard.card.lastFourDigits}`
                        : '•••• •••• •••• ••••'
                    }
                    cardHolder={activeCard.card.bank || 'TITULAR'}
                    cardExpiration={format(activeCard.payment, 'dd/MM')}
                    type={activeCard.card.style}
                    franchise={activeCard.card.franchise}
                    coverImage={activeCard.card.coverImage}
                    width={cardContainerWidth}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dot indicators */}
          <div className="flex justify-center items-center gap-2 mb-4">
            {todayRanking.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Tarjeta ${i + 1}`}
                onClick={() => goTo(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === activeIndex
                    ? 'w-6 h-2 bg-foreground'
                    : 'w-2 h-2 bg-foreground opacity-40'
                }`}
              />
            ))}
          </div>

          {/* Info card */}
          {activeCard && (
            <Card
              className="cursor-pointer hover:bg-accent/40 active:scale-[0.99] transition mb-6"
              onClick={() => setDetailCard(activeCard)}
            >
              <CardContent className="p-4 flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <CalendarDays className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-3xl font-semibold leading-none">
                    {activeCard.creditDays}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    días de crédito gratis
                  </p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-xs text-muted-foreground">Pagarías el</p>
                  <p className="text-sm font-semibold">
                    {format(activeCard.payment, "d 'de' MMMM", { locale: es })}
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0 ml-1" />
              </CardContent>
            </Card>
          )}

          {/* Lista de tarjetas */}
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">
            Tus tarjetas
          </p>
          <div className="flex flex-col gap-2 mb-4">
            {todayRanking.map((result) => (
              <button
                key={result.card.id}
                type="button"
                onClick={() => setDetailCard(result)}
                className="text-left"
              >
                <Card className="hover:bg-accent/40 active:scale-[0.99] transition">
                  <CardContent className="p-3 flex items-center gap-3">
                    <CardThumbnail card={result.card} />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm truncate">{result.card.name}</p>
                      <p className="text-xs text-muted-foreground">
                        Corte en {daysUntilCutOff(result.card)} días
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Paga el {format(result.payment, 'd MMM', { locale: es })}
                      </p>
                    </div>
                    <div className="flex items-center gap-0.5 text-muted-foreground flex-shrink-0">
                      <span className="text-sm font-medium">{result.creditDays}d</span>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </CardContent>
                </Card>
              </button>
            ))}
          </div>

          {/* Agregar tarjeta */}
          <Link
            to="/cards/new"
            className="flex items-center justify-center gap-2 w-full rounded-xl border border-dashed border-primary/40 bg-primary/5 text-primary text-sm font-medium py-3 hover:bg-primary/10 active:scale-[0.99] transition mb-6"
          >
            <Plus className="w-4 h-4" />
            Agregar tarjeta
          </Link>
        </>
      )}

      {/* Bottom sheet con detalles */}
      <CardDetailsSheet
        result={detailCard}
        onClose={() => setDetailCard(null)}
      />
    </main>
  )
}

function CardThumbnail({ card }: { card: CardType }) {
  if (card.coverImage) {
    return (
      <div className="w-12 h-10 rounded-lg overflow-hidden flex-shrink-0">
        <img src={card.coverImage} alt={card.name} className="w-full h-full object-cover" />
      </div>
    )
  }
  return (
    <div
      className="w-12 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
      style={{ background: card.color }}
    >
      <span className="text-white text-xs font-bold select-none">
        {(card.bank || card.name).slice(0, 2).toUpperCase()}
      </span>
    </div>
  )
}

function CardDetailsSheet({
  result,
  onClose,
}: {
  result: CalculationResult | null
  onClose: () => void
}) {
  const card = result?.card
  const daysToCut = card ? daysUntilCutOff(card) : 0

  const paymentLabel =
    card?.paymentType === 'fixed-day'
      ? `Día ${card.fixedPaymentDay ?? '—'} de cada mes`
      : card
      ? `${card.daysAfterCutOff ?? '—'} días después del corte`
      : ''

  return (
    <Sheet open={!!result} onClose={onClose}>
      {result && card && (
        <>
          <SheetHeader className="flex items-start gap-3">
            <CardThumbnail card={card} />
            <div className="flex-1 min-w-0">
              <SheetTitle>{card.name}</SheetTitle>
              <SheetDescription>
                {card.bank}
                {card.lastFourDigits ? ` · •••• ${card.lastFourDigits}` : ''}
              </SheetDescription>
            </div>
          </SheetHeader>

          <SheetBody className="space-y-5">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border p-4">
                <p className="text-3xl font-semibold leading-none">{result.creditDays}</p>
                <p className="text-xs text-muted-foreground mt-1">días de crédito gratis</p>
              </div>
              <div className="rounded-xl border p-4">
                <p className="text-3xl font-semibold leading-none">{daysToCut}</p>
                <p className="text-xs text-muted-foreground mt-1">días para el corte</p>
              </div>
            </div>

            <div className="rounded-xl border divide-y">
              <DetailRow label="Nombre" value={card.name} />
              {card.bank && <DetailRow label="Banco" value={card.bank} />}
              {card.lastFourDigits && (
                <DetailRow label="Últimos 4 dígitos" value={`•••• ${card.lastFourDigits}`} />
              )}
            </div>

            <div className="rounded-xl border divide-y">
              <DetailRow
                label="Próximo corte"
                value={format(result.cutOff, "d 'de' MMMM", { locale: es })}
              />
              <DetailRow
                label="Fecha de pago"
                value={format(result.payment, "d 'de' MMMM yyyy", { locale: es })}
              />
              <DetailRow label="Día de corte" value={`Día ${card.cutOffDay} de cada mes`} />
              <DetailRow label="Modalidad de pago" value={paymentLabel} />
              {card.alertDays != null && (
                <DetailRow label="Alerta" value={`${card.alertDays} días antes`} />
              )}
            </div>

            <div className="flex gap-2 pt-1">
              <Button variant="outline" className="flex-1" asChild>
                <Link to="/cards">Gestionar</Link>
              </Button>
              <Button className="flex-1" onClick={onClose}>
                Cerrar
              </Button>
            </div>
          </SheetBody>
        </>
      )}
    </Sheet>
  )
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between px-4 py-3">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-medium text-right">{value}</span>
    </div>
  )
}
