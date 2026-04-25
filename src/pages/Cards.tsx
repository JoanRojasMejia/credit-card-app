import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { Trash2, Plus } from 'lucide-react'
import { useCards } from '@/hooks/useCards'
import { calculatePaymentDate, daysUntilCutOff } from '@/lib/dates'
import { Button } from '@/components/ui/button'
import { CreditCard } from '@/components/shared-assets/credit-card/credit-card'

// Dimensiones de la tarjeta
const CARD_WIDTH = 310
const CARD_HEIGHT = Math.round((CARD_WIDTH * 190) / 316) // ≈ 186
// Altura visible de cada tarjeta apilada
const PEEK_HEIGHT = 52
// Cuánto del stack cubre el bolsillo frontal
const POUCH_OVERLAP = 110
// Altura del área de texto del bolsillo (debajo del stack)
const POUCH_TEXT_HEIGHT = 96
// Margen lateral del bolsillo respecto a las tarjetas
const POUCH_SIDE = 14

export default function Cards() {
  const { cards, deleteCard } = useCards()
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const selectedCard = cards.find((c) => c.id === selectedId) ?? null
  const selectedResult = selectedCard
    ? calculatePaymentDate(selectedCard, new Date())
    : null

  const stackHeight =
    cards.length > 0 ? CARD_HEIGHT + (cards.length - 1) * PEEK_HEIGHT : 0
  const walletHeight = stackHeight + POUCH_TEXT_HEIGHT
  const walletWidth = CARD_WIDTH + POUCH_SIDE * 2

  const handleDelete = () => {
    if (!selectedCard) return
    deleteCard(selectedCard.id)
    setSelectedId(null)
  }

  return (
    <main className="max-w-md mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-medium">Mis tarjetas</h1>
        {/* Mobile: icono circular. Desktop: botón con texto. */}
        <Link
          to="/cards/new"
          aria-label="Agregar tarjeta"
          className="sm:hidden inline-flex items-center justify-center h-9 w-9 rounded-full bg-primary text-primary-foreground hover:opacity-90 active:scale-95 transition shadow-sm"
        >
          <Plus className="h-4 w-4" />
        </Link>
        <Button size="sm" className="hidden sm:inline-flex" asChild>
          <Link to="/cards/new">
            <Plus className="h-4 w-4" />
            Agregar
          </Link>
        </Button>
      </div>

      {cards.length === 0 ? (
        <EmptyState />
      ) : (
        <>
          {/* Wallet */}
          <div
            className="relative mx-auto"
            style={{ width: walletWidth, height: walletHeight }}
          >
            {/* Stack de tarjetas */}
            <div
              className="absolute top-0"
              style={{
                left: POUCH_SIDE,
                width: CARD_WIDTH,
                height: stackHeight,
              }}
            >
              {cards.map((card, index) => {
                const isSelected = selectedId === card.id
                const hasSelection = selectedId !== null
                const depthOffset = cards.length - 1 - index

                return (
                  <motion.button
                    key={card.id}
                    type="button"
                    onClick={() =>
                      setSelectedId(isSelected ? null : card.id)
                    }
                    className="absolute top-0 left-0 w-full origin-top focus:outline-none"
                    initial={false}
                    animate={{
                      y: isSelected
                        ? -12
                        : hasSelection
                        ? walletHeight
                        : index * PEEK_HEIGHT,
                      scale: isSelected
                        ? 1.02
                        : 1 - depthOffset * 0.015,
                      opacity: hasSelection && !isSelected ? 0 : 1,
                    }}
                    transition={{
                      type: 'spring',
                      stiffness: 260,
                      damping: 26,
                    }}
                    style={{
                      zIndex: isSelected ? 50 : index + 1,
                      filter: isSelected
                        ? 'drop-shadow(0 24px 36px rgba(0,0,0,0.35))'
                        : `drop-shadow(0 ${2 + depthOffset}px ${
                            4 + depthOffset * 2
                          }px rgba(0,0,0,${0.08 + depthOffset * 0.02}))`,
                    }}
                  >
                    <CreditCard
                      company={card.name}
                      cardNumber={
                        card.lastFourDigits
                          ? `•••• •••• •••• ${card.lastFourDigits}`
                          : '•••• •••• •••• ••••'
                      }
                      cardHolder={card.bank || 'TITULAR'}
                      cardExpiration={
                        card.paymentType === 'fixed-day'
                          ? `D${card.fixedPaymentDay}`
                          : `+${card.daysAfterCutOff}D`
                      }
                      type={card.style}
                      franchise={card.franchise}
                      coverImage={card.coverImage}
                      width={CARD_WIDTH}
                    />
                  </motion.button>
                )
              })}
            </div>

            {/* Bolsillo frontal de cuero */}
            <WalletPouch
              top={stackHeight - POUCH_OVERLAP}
              hasSelection={!!selectedCard}
              count={cards.length}
            />
          </div>

          {/* Panel de información */}
          <AnimatePresence mode="wait">
            {selectedCard && selectedResult && (
              <motion.div
                key={selectedCard.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.25, delay: 0.15 }}
                className="mt-6 rounded-2xl border bg-card p-5 shadow-sm"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold">
                      {selectedCard.name}
                    </h3>
                    {selectedCard.bank && (
                      <p className="text-sm text-muted-foreground">
                        {selectedCard.bank}
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-semibold leading-none">
                      {selectedResult.creditDays}
                    </p>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">
                      días crédito
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm mb-5">
                  <InfoItem
                    label="Próximo corte"
                    value={format(selectedResult.cutOff, "d 'de' MMM", {
                      locale: es,
                    })}
                    hint={`en ${daysUntilCutOff(selectedCard)} días`}
                  />
                  <InfoItem
                    label="Fecha de pago"
                    value={format(selectedResult.payment, "d 'de' MMM", {
                      locale: es,
                    })}
                    hint={
                      selectedCard.paymentType === 'fixed-day'
                        ? `día ${selectedCard.fixedPaymentDay}`
                        : `+${selectedCard.daysAfterCutOff} días`
                    }
                  />
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => setSelectedId(null)}
                  >
                    Cerrar
                  </Button>
                  <Button variant="destructive" onClick={handleDelete}>
                    <Trash2 className="h-4 w-4" />
                    Eliminar
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </main>
  )
}

function InfoItem({
  label,
  value,
  hint,
}: {
  label: string
  value: string
  hint?: string
}) {
  return (
    <div className="rounded-xl bg-muted/50 px-3 py-2.5">
      <p className="text-[10px] text-muted-foreground uppercase tracking-widest">
        {label}
      </p>
      <p className="font-medium">{value}</p>
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  )
}

function WalletPouch({
  top,
  hasSelection,
  count,
}: {
  top: number
  hasSelection: boolean
  count: number
}) {
  return (
    <div
      className="absolute left-0 right-0 bottom-0 overflow-hidden"
      style={{
        top,
        borderTopLeftRadius: 38,
        borderTopRightRadius: 38,
        borderBottomLeftRadius: 26,
        borderBottomRightRadius: 26,
        background:
          'radial-gradient(ellipse 80% 60% at 30% 15%, #3a3a3a 0%, #1c1c1c 55%, #080808 100%)',
        boxShadow: [
          'inset 0 2px 3px rgba(255,255,255,0.08)',
          'inset 0 -3px 8px rgba(0,0,0,0.6)',
          'inset 0 0 0 1px rgba(0,0,0,0.4)',
          '0 12px 28px rgba(0,0,0,0.25)',
          '0 2px 6px rgba(0,0,0,0.15)',
        ].join(', '),
        zIndex: 20,
      }}
    >
      {/* Textura de grano de cuero */}
      <div
        className="absolute inset-0 opacity-[0.18] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.45) 0.5px, transparent 0)',
          backgroundSize: '3px 3px',
        }}
      />
      {/* Variación de color (manchas sutiles) */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 80%, rgba(255,255,255,0.04) 0%, transparent 40%),
            radial-gradient(circle at 80% 20%, rgba(0,0,0,0.25) 0%, transparent 50%)
          `,
        }}
      />

      {/* Brillo sutil en el borde superior (luz entrando a la abertura) */}
      <div
        className="absolute left-6 right-6 top-0 h-[3px] pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(255,255,255,0.25), transparent)',
          borderRadius: '3px',
        }}
      />

      {/* Sombra interior superior (la abertura) */}
      <div
        className="absolute left-0 right-0 top-0 h-6 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(0,0,0,0.5), transparent)',
        }}
      />

      {/* Costura decorativa */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: 10,
          left: 10,
          right: 10,
          bottom: 10,
          borderRadius: 30,
          border: '1px dashed rgba(255,255,255,0.07)',
        }}
      />

      {/* Texto */}
      <div className="absolute bottom-5 left-6 right-6">
        <p className="text-[10px] text-white/40 uppercase tracking-[0.2em] font-medium">
          Mi wallet
        </p>
        <AnimatePresence mode="wait">
          <motion.p
            key={hasSelection ? 'selected' : 'idle'}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="text-white text-xl font-semibold mt-0.5 tracking-tight"
          >
            {hasSelection
              ? 'Tarjeta seleccionada'
              : count === 1
              ? 'Toca tu tarjeta'
              : 'Toca para elegir'}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  )
}

function EmptyState() {
  return (
    <div className="text-center py-8">
      <div
        className="mx-auto mb-6 h-48 w-72 relative overflow-hidden"
        style={{
          borderTopLeftRadius: 38,
          borderTopRightRadius: 38,
          borderBottomLeftRadius: 26,
          borderBottomRightRadius: 26,
          background:
            'radial-gradient(ellipse 80% 60% at 30% 15%, #3a3a3a 0%, #1c1c1c 55%, #080808 100%)',
          boxShadow: [
            'inset 0 2px 3px rgba(255,255,255,0.08)',
            'inset 0 -3px 8px rgba(0,0,0,0.6)',
            '0 12px 28px rgba(0,0,0,0.25)',
          ].join(', '),
        }}
      >
        <div
          className="absolute inset-0 opacity-[0.18] mix-blend-overlay"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.45) 0.5px, transparent 0)',
            backgroundSize: '3px 3px',
          }}
        />
        <div className="absolute bottom-5 left-6 right-6 text-left">
          <p className="text-[10px] text-white/40 uppercase tracking-[0.2em]">
            Mi wallet
          </p>
          <p className="text-white text-xl font-semibold">Vacía</p>
        </div>
      </div>
      <p className="text-muted-foreground text-sm mb-4">
        Agrega tu primera tarjeta para empezar.
      </p>
      <Button asChild>
        <Link to="/cards/new">
          <Plus className="h-4 w-4" />
          Agregar tarjeta
        </Link>
      </Button>
    </div>
  )
}
