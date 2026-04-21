import { useState, useMemo } from 'react'
import { calculatePaymentDate, sortByConvenience } from '@/lib/dates'
import type { Card } from '@/store/cardsStore'

export function useDates(cards: Card[]) {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())
  const [selectedCard, setSelectedCard] = useState<Card | null>(null)

  const calculationResult = useMemo(() => {
    if (!selectedCard) return null
    return calculatePaymentDate(selectedCard, selectedDate)
  }, [selectedCard, selectedDate])

  const todayRanking = useMemo(
    () => sortByConvenience(cards, new Date()),
    [cards]
  )

  return {
    selectedDate,
    setSelectedDate,
    selectedCard,
    setSelectedCard,
    calculationResult,
    todayRanking,
  }
}
