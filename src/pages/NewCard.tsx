import { useState, useRef, useLayoutEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCards } from '@/hooks/useCards'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  CreditCard,
  type CardFranchise,
  type CreditCardType,
} from '@/components/shared-assets/credit-card/credit-card'
import { cn } from '@/lib/utils'
import { ArrowLeft, Upload, X } from 'lucide-react'

// Hook que mide el ancho real del contenedor para escalar la tarjeta al 100%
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

const FRANCHISES: { value: CardFranchise; label: string }[] = [
  { value: 'visa', label: 'Visa' },
  { value: 'mastercard', label: 'Mastercard' },
  { value: 'amex', label: 'Amex' },
]

const STYLES: { value: CreditCardType; label: string; color: string }[] = [
  { value: 'brand-dark', label: 'Brand oscuro', color: '#26215C' },
  { value: 'brand-light', label: 'Brand claro', color: '#CECBF6' },
  { value: 'gray-dark', label: 'Gris oscuro', color: '#171717' },
  { value: 'gray-light', label: 'Gris claro', color: '#F5F5F5' },
  { value: 'gradient-strip', label: 'Gradiente azul', color: '#A5C0EE' },
  { value: 'gradient-strip-vertical', label: 'Gradiente rosa', color: '#FBC2EB' },
  { value: 'salmon-strip', label: 'Salmón', color: '#F4D9D0' },
  { value: 'transparent-gradient', label: 'Multicolor', color: '#534AB7' },
]

export default function NewCard() {
  const navigate = useNavigate()
  const { addCard } = useCards()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [previewRef, previewWidth] = useContainerWidth<HTMLDivElement>()

  const [form, setForm] = useState({
    name: '',
    bank: '',
    lastFourDigits: '',
    color: STYLES[0].color,
    style: 'brand-dark' as CreditCardType,
    franchise: 'visa' as CardFranchise,
    coverImage: undefined as string | undefined,
    cutOffDay: 1,
    paymentType: 'fixed-day' as 'fixed-day' | 'days-after-cutoff',
    fixedPaymentDay: 15,
    daysAfterCutOff: 20,
  })

  const handleSubmit = () => {
    if (!form.name || !form.cutOffDay) return
    addCard(form)
    navigate('/cards')
  }

  const field = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) =>
    setForm((f) => ({ ...f, [key]: value }))

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => field('coverImage', reader.result as string)
    reader.readAsDataURL(file)
  }

  const pickStyle = (style: CreditCardType, color: string) =>
    setForm((f) => ({ ...f, style, color }))

  // Formatear número con últimos 4 dígitos
  const displayNumber = form.lastFourDigits
    ? `•••• •••• •••• ${form.lastFourDigits.padEnd(4, '•')}`
    : '•••• •••• •••• ••••'

  return (
    <main className="max-w-md mx-auto px-4 py-6">
      <div className="flex items-center gap-3 mb-6">
        {/* Mobile: icono circular. Desktop: botón con texto. */}
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Volver"
          className="sm:hidden inline-flex items-center justify-center h-9 w-9 rounded-full border border-border bg-card text-foreground hover:bg-accent active:scale-95 transition shadow-sm"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <Button
          size="sm"
          onClick={() => navigate(-1)}
          className="hidden sm:inline-flex"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver
        </Button>
        <h1 className="text-xl font-medium">Nueva tarjeta</h1>
      </div>

      {/* Preview en vivo — 100% del ancho del contenedor */}
      <div ref={previewRef} className="w-full mb-6">
        {previewWidth > 0 && (
          <CreditCard
            company={form.name || 'Mi tarjeta'}
            cardNumber={displayNumber}
            cardHolder={form.bank || 'TITULAR'}
            cardExpiration={
              form.paymentType === 'fixed-day'
                ? `D${form.fixedPaymentDay}`
                : `+${form.daysAfterCutOff}D`
            }
            type={form.style}
            franchise={form.franchise}
            coverImage={form.coverImage}
            width={previewWidth}
          />
        )}
      </div>

      <div className="flex flex-col gap-4">

        {/* Nombre */}
        <div className="space-y-1.5">
          <Label htmlFor="name">Nombre</Label>
          <Input
            id="name"
            placeholder="ej. Bancolombia Visa"
            value={form.name}
            onChange={(e) => field('name', e.target.value)}
          />
        </div>

        {/* Banco */}
        <div className="space-y-1.5">
          <Label htmlFor="bank">Banco</Label>
          <Input
            id="bank"
            placeholder="ej. Bancolombia"
            value={form.bank}
            onChange={(e) => field('bank', e.target.value)}
          />
        </div>

        {/* Últimos dígitos */}
        <div className="space-y-1.5">
          <Label htmlFor="last-digits">Últimos 4 dígitos</Label>
          <Input
            id="last-digits"
            maxLength={4}
            placeholder="1234"
            value={form.lastFourDigits}
            onChange={(e) => field('lastFourDigits', e.target.value.replace(/\D/g, ''))}
          />
        </div>

        {/* Franquicia */}
        <div className="space-y-2">
          <Label>Franquicia</Label>
          <div className="grid grid-cols-3 gap-2">
            {FRANCHISES.map((f) => (
              <button
                key={f.value}
                type="button"
                onClick={() => field('franchise', f.value)}
                className={cn(
                  'rounded-lg border py-2.5 px-3 text-sm font-medium transition',
                  form.franchise === f.value
                    ? 'border-primary bg-primary/10 text-foreground'
                    : 'border-border bg-card text-muted-foreground hover:bg-accent'
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Día de corte */}
        <div className="space-y-1.5">
          <Label htmlFor="cutoff-day">Día de corte</Label>
          <Input
            id="cutoff-day"
            type="number"
            min={1}
            max={31}
            value={form.cutOffDay}
            onChange={(e) => field('cutOffDay', Number(e.target.value))}
          />
        </div>

        {/* Tipo de pago */}
        <div className="space-y-2">
          <Label>Tipo de pago</Label>
          <div className="flex gap-2">
            {(['fixed-day', 'days-after-cutoff'] as const).map((type) => (
              <Button
                key={type}
                variant={form.paymentType === type ? 'default' : 'outline'}
                className="flex-1"
                onClick={() => field('paymentType', type)}
              >
                {type === 'fixed-day' ? 'Día fijo' : 'Días después del corte'}
              </Button>
            ))}
          </div>
        </div>

        {/* Configuración según tipo */}
        {form.paymentType === 'fixed-day' ? (
          <div className="space-y-1.5">
            <Label htmlFor="fixed-day">Día fijo de pago</Label>
            <Input
              id="fixed-day"
              type="number"
              min={1}
              max={31}
              value={form.fixedPaymentDay}
              onChange={(e) => field('fixedPaymentDay', Number(e.target.value))}
            />
          </div>
        ) : (
          <div className="space-y-1.5">
            <Label htmlFor="days-after">Días después del corte</Label>
            <Input
              id="days-after"
              type="number"
              min={1}
              max={60}
              value={form.daysAfterCutOff}
              onChange={(e) => field('daysAfterCutOff', Number(e.target.value))}
            />
          </div>
        )}

        {/* Imagen de carátula (opcional) */}
        <div className="space-y-2">
          <Label>Imagen de carátula (opcional)</Label>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageUpload}
          />
          {form.coverImage ? (
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => fileInputRef.current?.click()}
              >
                Cambiar imagen
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => field('coverImage', undefined)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <Button
              variant="outline"
              className="w-full"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="h-4 w-4" />
              Subir imagen
            </Button>
          )}
        </div>

        {/* Estilo de tarjeta */}
        <div className="space-y-2">
          <Label>Estilo de tarjeta</Label>
          <div className="grid grid-cols-4 gap-2">
            {STYLES.map((s) => (
              <button
                key={s.value}
                type="button"
                onClick={() => pickStyle(s.value, s.color)}
                className={cn(
                  'aspect-[316/190] rounded-lg overflow-hidden transition-all',
                  form.style === s.value && !form.coverImage
                    ? 'ring-2 ring-primary ring-offset-2'
                    : 'opacity-70 hover:opacity-100'
                )}
                title={s.label}
              >
                <CreditCard type={s.value} width={74} />
              </button>
            ))}
          </div>
          {form.coverImage && (
            <p className="text-xs text-muted-foreground">
              La imagen de carátula reemplaza el estilo seleccionado.
            </p>
          )}
        </div>

        {/* Submit */}
        <Button
          onClick={handleSubmit}
          disabled={!form.name}
          className="w-full mt-2"
          size="lg"
        >
          Guardar tarjeta
        </Button>

      </div>
    </main>
  )
}
