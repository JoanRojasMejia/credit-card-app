import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCards } from '@/hooks/useCards'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const COLORS = [
  '#26215C', '#1D9E75', '#D85A30', '#534AB7',
  '#185FA5', '#BA7517', '#993556', '#3B6D11',
]

export default function NewCard() {
  const navigate = useNavigate()
  const { addCard } = useCards()

  const [form, setForm] = useState({
    name: '',
    bank: '',
    lastFourDigits: '',
    color: COLORS[0],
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

  const field = (key: keyof typeof form, value: unknown) =>
    setForm((f) => ({ ...f, [key]: value }))

  return (
    <main className="max-w-md mx-auto px-4 py-6">
      <div className="flex items-center gap-3 mb-6">
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
          ‹ Volver
        </Button>
        <h1 className="text-xl font-medium">Nueva tarjeta</h1>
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

        {/* Color */}
        <div className="space-y-2">
          <Label>Color</Label>
          <div className="flex gap-2 flex-wrap">
            {COLORS.map((c) => (
              <button
                key={c}
                onClick={() => field('color', c)}
                className="w-8 h-8 rounded-full border-2 transition-transform hover:scale-110"
                style={{
                  background: c,
                  borderColor: form.color === c ? c : 'transparent',
                  outline: form.color === c ? `2px solid ${c}` : 'none',
                  outlineOffset: '2px',
                }}
              />
            ))}
          </div>
        </div>

        {/* Submit */}
        <Button
          onClick={handleSubmit}
          disabled={!form.name}
          className="w-full mt-2"
          size="lg"
          style={{ background: form.color }}
        >
          Guardar tarjeta
        </Button>

      </div>
    </main>
  )
}
