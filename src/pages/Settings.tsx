export default function Settings() {
  return (
    <main className="max-w-md mx-auto px-4 py-6">
      <h1 className="text-xl font-medium text-gray-900 mb-6">Ajustes</h1>

      <div className="flex flex-col gap-3">
        <div className="bg-white rounded-xl border border-gray-100 p-4">
          <p className="text-sm font-medium text-gray-900 mb-1">Cuenta</p>
          <p className="text-xs text-gray-400">
            Próximamente: login con Supabase para sincronizar entre dispositivos.
          </p>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-4">
          <p className="text-sm font-medium text-gray-900 mb-1">Alertas</p>
          <p className="text-xs text-gray-400">
            Próximamente: recibe notificaciones antes del vencimiento de cada tarjeta.
          </p>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-4">
          <p className="text-sm font-medium text-gray-900 mb-1">Datos</p>
          <p className="text-xs text-gray-400">
            Tus datos se guardan localmente en este dispositivo por ahora.
          </p>
        </div>
      </div>
    </main>
  )
}
