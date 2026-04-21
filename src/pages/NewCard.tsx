import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCards } from '@/hooks/useCards'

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
        <button onClick={() => navigate(-1)} className="text-gray-400 hover:text-gray-700">
          ‹ Volver
        </button>
        <h1 className="text-xl font-medium text-gray-900">Nueva tarjeta</h1>
      </div>

      <div className="flex flex-col gap-4">

        {/* Nombre */}
        <div>
          <label className="text-xs text-gray-400 uppercase tracking-widest block mb-1">
            Nombre
          </label>
          <input
            type="text"
            placeholder="ej. Bancolombia Visa"
            value={form.name}
            onChange={(e) => field('name', e.target.value)}
            className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-400"
          />
        </div>

        {/* Banco */}
        <div>
          <label className="text-xs text-gray-400 uppercase tracking-widest block mb-1">
            Banco
          </label>
          <input
            type="text"
            placeholder="ej. Bancolombia"
            value={form.bank}
            onChange={(e) => field('bank', e.target.value)}
            className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-400"
          />
        </div>

        {/* Últimos dígitos */}
        <div>
          <label className="text-xs text-gray-400 uppercase tracking-widest block mb-1">
            Últimos 4 dígitos
          </label>
          <input
            type="text"
            maxLength={4}
            placeholder="1234"
            value={form.lastFourDigits}
            onChange={(e) => field('lastFourDigits', e.target.value.replace(/\D/g, ''))}
            className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-400"
          />
        </div>

        {/* Día de corte */}
        <div>
          <label className="text-xs text-gray-400 uppercase tracking-widest block mb-1">
            Día de corte
          </label>
          <input
            type="number"
            min={1}
            max={31}
            value={form.cutOffDay}
            onChange={(e) => field('cutOffDay', Number(e.target.value))}
            className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-400"
          />
        </div>

        {/* Tipo de pago */}
        <div>
          <label className="text-xs text-gray-400 uppercase tracking-widest block mb-2">
            Tipo de pago
          </label>
          <div className="flex gap-2">
            {(['fixed-day', 'days-after-cutoff'] as const).map((type) => (
              <button
                key={type}
                onClick={() => field('paymentType', type)}
                className={`flex-1 py-2.5 rounded-xl text-sm border transition-colors ${
                  form.paymentType === type
                    ? 'border-brand-400 bg-brand-50 text-brand-800 font-medium'
                    : 'border-gray-100 bg-white text-gray-500'
                }`}
              >
                {type === 'fixed-day' ? 'Día fijo' : 'Días después del corte'}
              </button>
            ))}
          </div>
        </div>

        {/* Configuración según tipo */}
        {form.paymentType === 'fixed-day' ? (
          <div>
            <label className="text-xs text-gray-400 uppercase tracking-widest block mb-1">
              Día fijo de pago
            </label>
            <input
              type="number"
              min={1}
              max={31}
              value={form.fixedPaymentDay}
              onChange={(e) => field('fixedPaymentDay', Number(e.target.value))}
              className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-400"
            />
          </div>
        ) : (
          <div>
            <label className="text-xs text-gray-400 uppercase tracking-widest block mb-1">
              Días después del corte
            </label>
            <input
              type="number"
              min={1}
              max={60}
              value={form.daysAfterCutOff}
              onChange={(e) => field('daysAfterCutOff', Number(e.target.value))}
              className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-400"
            />
          </div>
        )}

        {/* Color */}
        <div>
          <label className="text-xs text-gray-400 uppercase tracking-widest block mb-2">
            Color
          </label>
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
        <button
          onClick={handleSubmit}
          disabled={!form.name}
          className="w-full mt-2 py-3.5 rounded-xl font-medium text-sm text-white disabled:opacity-40 transition-opacity"
          style={{ background: form.color }}
        >
          Guardar tarjeta
        </button>

      </div>
    </main>
  )
}
