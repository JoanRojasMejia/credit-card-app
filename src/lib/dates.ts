import {
  addDays,
  addMonths,
  setDate,
  isBefore,
  differenceInDays,
  startOfDay,
} from 'date-fns'
import type { Card } from '@/store/cardsStore'

/**
 * Dado hoy y el día de corte de la tarjeta,
 * retorna la fecha del próximo corte.
 */
export function nextCutOff(today: Date, cutOffDay: number): Date {
  const thisMonth = setDate(startOfDay(today), cutOffDay)
  // Si el corte de este mes ya pasó, el próximo es el mes siguiente
  if (isBefore(thisMonth, today) || thisMonth.getTime() === today.getTime()) {
    return setDate(addMonths(today, 1), cutOffDay)
  }
  return thisMonth
}

/**
 * Dado el próximo corte y la configuración de pago de la tarjeta,
 * retorna la fecha exacta en que vence el pago.
 */
export function getPaymentDate(cutOff: Date, card: Card): Date {
  if (card.paymentType === 'days-after-cutoff') {
    return addDays(cutOff, card.daysAfterCutOff ?? 20)
  }
  // día fijo: el día N del mes siguiente al corte
  const cutOffMonth = cutOff.getMonth()
  const cutOffYear = cutOff.getFullYear()
  const candidate = new Date(cutOffYear, cutOffMonth + 1, card.fixedPaymentDay ?? 15)
  // Si el día fijo ya cayó antes del corte, va al mes siguiente
  if (isBefore(candidate, cutOff)) {
    return new Date(cutOffYear, cutOffMonth + 2, card.fixedPaymentDay ?? 15)
  }
  return candidate
}

/**
 * Resultado completo del cálculo para una compra hipotética.
 */
export interface CalculationResult {
  card: Card
  purchaseDate: Date
  cutOff: Date
  payment: Date
  creditDays: number
}

/**
 * Calcula cuándo pagarías si compras en `purchaseDate` con `card`.
 */
export function calculatePaymentDate(
  card: Card,
  purchaseDate: Date
): CalculationResult {
  const purchase = startOfDay(purchaseDate)
  const cutOff = nextCutOff(purchase, card.cutOffDay)
  const payment = getPaymentDate(cutOff, card)
  const creditDays = differenceInDays(payment, purchase)

  return { card, purchaseDate: purchase, cutOff, payment, creditDays }
}

/**
 * Ordena tarjetas de mayor a menor días de crédito gratis para una fecha dada.
 * La primera es la más conveniente para usar hoy.
 */
export function sortByConvenience(
  cards: Card[],
  date: Date = new Date()
): CalculationResult[] {
  return cards
    .map((c) => calculatePaymentDate(c, date))
    .sort((a, b) => b.creditDays - a.creditDays)
}

/**
 * Retorna cuántos días faltan para el próximo corte de una tarjeta.
 */
export function daysUntilCutOff(card: Card, today: Date = new Date()): number {
  const cutOff = nextCutOff(startOfDay(today), card.cutOffDay)
  return differenceInDays(cutOff, startOfDay(today))
}
