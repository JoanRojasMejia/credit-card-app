import { useMemo } from 'react'
import { cx, sortCx } from '@/lib/utils/cx'
import {
  AmexIcon,
  MastercardIcon,
  MastercardIconWhite,
  VisaIcon,
} from './icons'

export type CardFranchise = 'visa' | 'mastercard' | 'amex'

const BEFORE_OVERLAY = 'before:pointer-events-none before:absolute before:inset-0 before:z-[1] before:rounded-[inherit] before:ring-1 before:ring-inset'

const styles = sortCx({
  // Normal
  transparent: {
    root: `bg-black/10 bg-gradient-to-br from-white/30 to-transparent backdrop-blur-[6px] ${BEFORE_OVERLAY} before:ring-white/30`,
    company: 'text-white',
    footerText: 'text-white',
    paypassIcon: 'text-white',
    cardTypeRoot: 'bg-white/10'
  },
  'transparent-gradient': {
    root: `bg-black/10 bg-gradient-to-br from-white/30 to-transparent backdrop-blur-[6px] ${BEFORE_OVERLAY} before:ring-white/30`,
    company: 'text-white',
    footerText: 'text-white',
    paypassIcon: 'text-white',
    cardTypeRoot: 'bg-white/10'
  },
  'brand-dark': {
    root: `bg-gradient-to-tr from-brand-900 to-brand-600 ${BEFORE_OVERLAY} before:ring-white/30`,
    company: 'text-white',
    footerText: 'text-white',
    paypassIcon: 'text-white',
    cardTypeRoot: 'bg-white/10'
  },
  'brand-light': {
    root: `bg-brand-100 ${BEFORE_OVERLAY} before:ring-black/10`,
    company: 'text-neutral-700',
    footerText: 'text-neutral-700',
    paypassIcon: 'text-white',
    cardTypeRoot: 'bg-white'
  },
  'gray-dark': {
    root: `bg-gradient-to-tr from-neutral-900 to-neutral-700 ${BEFORE_OVERLAY} before:ring-white/30`,
    company: 'text-white',
    footerText: 'text-white',
    paypassIcon: 'text-white',
    cardTypeRoot: 'bg-white/10'
  },
  'gray-light': {
    root: `bg-neutral-100 ${BEFORE_OVERLAY} before:ring-black/10`,
    company: 'text-neutral-700',
    footerText: 'text-neutral-700',
    paypassIcon: 'text-neutral-400',
    cardTypeRoot: 'bg-white'
  },

  // Strip
  'transparent-strip': {
    root: `bg-gradient-to-br from-white/30 to-transparent backdrop-blur-[6px] ${BEFORE_OVERLAY} before:ring-white/30`,
    company: 'text-white',
    footerText: 'text-white',
    paypassIcon: 'text-white',
    cardTypeRoot: 'bg-white/10'
  },
  'gray-strip': {
    root: `bg-neutral-100 ${BEFORE_OVERLAY} before:ring-white/30`,
    company: 'text-neutral-700',
    footerText: 'text-white',
    paypassIcon: 'text-neutral-400',
    cardTypeRoot: 'bg-white/10'
  },
  'gradient-strip': {
    root: `bg-gradient-to-b from-[#A5C0EE] to-[#FBC5EC] ${BEFORE_OVERLAY} before:ring-white/30`,
    company: 'text-white',
    footerText: 'text-white',
    paypassIcon: 'text-white',
    cardTypeRoot: 'bg-white/10'
  },
  'salmon-strip': {
    root: `bg-[#F4D9D0] ${BEFORE_OVERLAY} before:ring-white/30`,
    company: 'text-neutral-700',
    footerText: 'text-white',
    paypassIcon: 'text-white',
    cardTypeRoot: 'bg-white/10'
  },

  // Vertical strip
  'gray-strip-vertical': {
    root: `bg-gradient-to-br from-white/30 to-transparent ${BEFORE_OVERLAY} before:ring-white/30`,
    company: 'text-white',
    footerText: 'text-white',
    paypassIcon: 'text-neutral-400',
    cardTypeRoot: 'bg-white/10'
  },
  'gradient-strip-vertical': {
    root: `bg-gradient-to-b from-[#FBC2EB] to-[#A18CD1] ${BEFORE_OVERLAY} before:ring-white/30`,
    company: 'text-white',
    footerText: 'text-white',
    paypassIcon: 'text-white',
    cardTypeRoot: 'bg-white/10'
  },
  'salmon-strip-vertical': {
    root: `bg-[#F4D9D0] ${BEFORE_OVERLAY} before:ring-white/30`,
    company: 'text-white',
    footerText: 'text-white',
    paypassIcon: 'text-white',
    cardTypeRoot: 'bg-white/10'
  }
})

const _NORMAL_TYPES = [
  'transparent',
  'transparent-gradient',
  'brand-dark',
  'brand-light',
  'gray-dark',
  'gray-light'
] as const
const STRIP_TYPES = ['transparent-strip', 'gray-strip', 'gradient-strip', 'salmon-strip'] as const
const VERTICAL_STRIP_TYPES = [
  'gray-strip-vertical',
  'gradient-strip-vertical',
  'salmon-strip-vertical'
] as const

const CARD_WITH_COLOR_LOGO = ['brand-dark', 'brand-light', 'gray-dark', 'gray-light'] as const

type CreditCardType =
  | (typeof _NORMAL_TYPES)[number]
  | (typeof STRIP_TYPES)[number]
  | (typeof VERTICAL_STRIP_TYPES)[number]

export type { CreditCardType }

interface CreditCardProps {
  company?: string
  cardNumber?: string
  cardHolder?: string
  cardExpiration?: string
  type?: CreditCardType
  franchise?: CardFranchise
  coverImage?: string
  className?: string
  width?: number
}

const FranchiseLogo = ({
  franchise,
  colored,
}: {
  franchise: CardFranchise
  colored: boolean
}) => {
  if (franchise === 'visa') {
    return (
      <VisaIcon className={colored ? 'text-[#1A1F71]' : 'text-white'} />
    )
  }
  if (franchise === 'amex') {
    return (
      <AmexIcon className={colored ? 'text-[#2E77BC]' : 'text-white/30'} />
    )
  }
  return colored ? <MastercardIcon /> : <MastercardIconWhite />
}

const calculateScale = (desiredWidth: number, originalWidth: number, originalHeight: number) => {
  // Calculate the scale factor
  const scale = desiredWidth / originalWidth

  // Calculate the new dimensions
  const scaledWidth = originalWidth * scale
  const scaledHeight = originalHeight * scale

  return {
    scale: scale.toFixed(4), // Scale rounded to 4 decimal places
    scaledWidth: scaledWidth.toFixed(2), // Width rounded to 2 decimal places
    scaledHeight: scaledHeight.toFixed(2) // Height rounded to 2 decimal places
  }
}

export const CreditCard = ({
  company = 'Untitled.',
  cardNumber = '1234 1234 1234 1234',
  cardHolder = 'OLIVIA RHYE',
  cardExpiration = '06/28',
  type = 'brand-dark',
  franchise = 'mastercard',
  coverImage,
  className,
  width
}: CreditCardProps) => {
  const originalWidth = 316
  const originalHeight = 190

  const { scale, scaledWidth, scaledHeight } = useMemo(() => {
    if (!width)
      return {
        scale: 1,
        scaledWidth: originalWidth,
        scaledHeight: originalHeight
      }

    return calculateScale(width, originalWidth, originalHeight)
  }, [width])

  return (
    <div
      style={{
        width: `${scaledWidth}px`,
        height: `${scaledHeight}px`
      }}
      className={cx('relative flex', className)}
    >
      <div
        style={{
          transform: `scale(${scale})`,
          width: `${originalWidth}px`,
          height: `${originalHeight}px`
        }}
        className={cx(
          'absolute top-0 left-0 flex origin-top-left flex-col justify-between overflow-hidden rounded-2xl p-4',
          !coverImage && styles[type].root
        )}
      >
        {/* Cover image (opcional) — reemplaza el estilo base */}
        {coverImage && (
          <>
            <div
              className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${coverImage})` }}
            />
            {/* Gradiente sutil solo en la esquina del chip para asegurar legibilidad */}
            <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-bl from-black/25 via-transparent to-transparent" />
          </>
        )}
        {/* Horizontal strip */}
        {!coverImage && STRIP_TYPES.includes(type as (typeof STRIP_TYPES)[number]) && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-1/2 bg-neutral-800"></div>
        )}
        {/* Vertical stripe */}
        {!coverImage && VERTICAL_STRIP_TYPES.includes(type as (typeof VERTICAL_STRIP_TYPES)[number]) && (
          <div className="pointer-events-none absolute inset-y-0 left-0 right-[88px] z-0 bg-neutral-800"></div>
        )}
        {/* Gradient diffusor */}
        {!coverImage && type === 'transparent-gradient' && (
          <div className="absolute -top-4 -left-4 grid grid-cols-2 blur-3xl">
            <div className="h-20 w-20 rounded-tl-full bg-pink-500 opacity-30" />
            <div className="h-20 w-20 rounded-tr-full bg-orange-500 opacity-50" />
            <div className="h-20 w-20 rounded-bl-full bg-blue-500 opacity-30" />
            <div className="h-20 w-20 rounded-br-full bg-green-500 opacity-30" />
          </div>
        )}

        {coverImage ? (
          <>
            {/* Espaciador superior para mantener la posición del chip en la parte inferior */}
            <div />

            {/* Cuando hay imagen de carátula: solo un chip pequeño con la info calculada */}
            {cardExpiration && (
              <div className="relative z-[2] flex justify-end">
                <span className="inline-flex items-center rounded-full bg-black/45 backdrop-blur-md px-2.5 py-1 text-[11px] font-semibold text-white tracking-wider tabular-nums ring-1 ring-inset ring-white/15">
                  {cardExpiration}
                </span>
              </div>
            )}
          </>
        ) : (
          <>
            <div className="relative flex items-start justify-between px-1 pt-1 z-[2]">
              <div className={cx('text-base leading-[normal] font-semibold', styles[type].company)}>
                {company}
              </div>

              {/* <PaypassIcon className={styles[type].paypassIcon} /> */}
            </div>

            <div className="relative flex items-end justify-between gap-3 z-[2]">
              <div className="flex min-w-0 flex-col gap-2">
                <div className="flex items-end gap-1">
                  <p
                    style={{
                      wordBreak: 'break-word'
                    }}
                    className={cx(
                      'text-xs leading-snug font-semibold tracking-[0.6px] uppercase',
                      styles[type].footerText
                    )}
                  >
                    {cardHolder}
                  </p>
                  <p
                    className={cx(
                      'ml-auto text-right text-xs leading-[normal] font-semibold tracking-[0.6px] tabular-nums',
                      styles[type].footerText
                    )}
                  >
                    {cardExpiration}
                  </p>
                </div>
                <div
                  className={cx(
                    'text-base leading-[normal] font-semibold tracking-[1px] tabular-nums',
                    styles[type].footerText
                  )}
                >
                  {cardNumber}

                  {/* Espaciador invisible para mantener el espacio del número aunque esté vacío */}
                  <span className="pointer-events-none invisible inline-block w-0 max-w-0 opacity-0">
                    1
                  </span>
                </div>
              </div>

              <div
                className={cx(
                  'flex h-8 w-[46px] shrink-0 items-center justify-center rounded',
                  styles[type].cardTypeRoot
                )}
              >
                <FranchiseLogo
                  franchise={franchise}
                  colored={CARD_WITH_COLOR_LOGO.includes(
                    type as (typeof CARD_WITH_COLOR_LOGO)[number]
                  )}
                />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
