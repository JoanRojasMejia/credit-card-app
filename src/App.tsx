import { BrowserRouter, Routes, Route } from 'react-router-dom'
import BottomNav from '@/components/layout/BottomNav'
import Home from '@/pages/Home'
import Calculator from '@/pages/Calculator'
import Cards from '@/pages/Cards'
import NewCard from '@/pages/NewCard'
import Settings from '@/pages/Settings'
import { useTheme } from '@/hooks/useTheme'

export default function App() {
  // Inicializa el tema (light/dark/system) al arrancar la app
  useTheme()

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background text-foreground pb-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="/cards" element={<Cards />} />
          <Route path="/cards/new" element={<NewCard />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
        <BottomNav />
      </div>
    </BrowserRouter>
  )
}
