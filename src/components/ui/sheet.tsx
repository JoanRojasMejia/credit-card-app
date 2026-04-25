import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { createPortal } from 'react-dom'
import { cn } from '@/lib/utils'

interface SheetProps {
  open: boolean
  onClose: () => void
  children: React.ReactNode
  className?: string
  /**
   * Breakpoint (px) a partir del cual el sheet sale desde la derecha
   * en vez de desde abajo. Default: 768 (Tailwind md).
   */
  desktopBreakpoint?: number
}

/**
 * Hook que detecta si el viewport supera el breakpoint dado.
 * En desktop abrimos el sheet desde la derecha; en móvil desde abajo.
 */
function useIsDesktop(breakpoint: number) {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia(`(min-width: ${breakpoint}px)`).matches
      : false
  )

  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${breakpoint}px)`)
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [breakpoint])

  return isDesktop
}

/**
 * Sheet adaptativo:
 * - Móvil: sube desde abajo, con handle y swipe-down para cerrar.
 * - Desktop: entra desde la derecha, sin drag.
 * Cierra al tocar backdrop o con Escape.
 */
export function Sheet({
  open,
  onClose,
  children,
  className,
  desktopBreakpoint = 768,
}: SheetProps) {
  const isDesktop = useIsDesktop(desktopBreakpoint)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  const sheetMotion = isDesktop
    ? {
        initial: { x: '100%' },
        animate: { x: 0 },
        exit: { x: '100%' },
      }
    : {
        initial: { y: '100%' },
        animate: { y: 0 },
        exit: { y: '100%' },
      }

  const sheetClass = isDesktop
    ? 'fixed inset-y-0 right-0 z-50 w-full max-w-md bg-background shadow-xl overflow-y-auto'
    : 'fixed inset-x-0 bottom-0 z-50 rounded-t-2xl bg-background shadow-xl max-h-[85vh] overflow-y-auto'

  return createPortal(
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />

          {/* Sheet */}
          <motion.div
            key={isDesktop ? 'side' : 'bottom'}
            role="dialog"
            aria-modal="true"
            className={cn(sheetClass, className)}
            {...sheetMotion}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            drag={isDesktop ? false : 'y'}
            dragConstraints={isDesktop ? undefined : { top: 0, bottom: 0 }}
            dragElastic={isDesktop ? undefined : { top: 0, bottom: 0.5 }}
            onDragEnd={
              isDesktop
                ? undefined
                : (_, info) => {
                    if (info.offset.y > 120 || info.velocity.y > 600) onClose()
                  }
            }
          >
            {/* Handle — sólo móvil */}
            {!isDesktop && (
              <div className="sticky top-0 pt-3 pb-1 flex justify-center bg-background">
                <div className="h-1.5 w-10 rounded-full bg-muted-foreground/25" />
              </div>
            )}
            {isDesktop && <div className="h-4" />}
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body
  )
}

export function SheetHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('px-5 pt-2 pb-4', className)} {...props} />
}

export function SheetTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2
      className={cn('text-lg font-semibold leading-tight', className)}
      {...props}
    />
  )
}

export function SheetDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn('text-sm text-muted-foreground mt-1', className)}
      {...props}
    />
  )
}

export function SheetBody({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('px-5 pb-6', className)} {...props} />
}
