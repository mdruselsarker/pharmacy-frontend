'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { COLORS } from '@/lib/theme/constants'

export interface ToastProps {
  id: string
  title: string
  description?: string
  variant?: 'success' | 'error' | 'warning' | 'info'
  duration?: number
}

type ToastState = {
  toasts: ToastProps[]
  addToast: (toast: Omit<ToastProps, 'id'>) => void
  removeToast: (id: string) => void
  clearToasts: () => void
}

export const useToast = () => {
  const [toasts, setToasts] = useState<ToastProps[]>([])

  function addToast(toast: Omit<ToastProps, 'id'>) {
    const id = Math.random().toString(36).substring(2, 9)
    const duration = toast.duration ?? 3000
    const toastWithId = {
      ...toast,
      id,
      duration,
    }
    setToasts(prev => [...prev, toastWithId])

    if (duration !== Infinity) {
      setTimeout(() => {
        removeToast(id)
      }, duration)
    }
  }

  function removeToast(id: string) {
    setToasts(prev => prev.filter(toast => toast.id !== id))
  }

  function clearToasts() {
    setToasts([])
  }

  return {
    toasts,
    addToast,
    removeToast,
    clearToasts,
  }
}

export function ToastContainer({ toasts, onRemove }: { toasts: ToastProps[]; onRemove?: (id: string) => void }) {
  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-3 w-full max-w-sm pr-4">
      {toasts.map((toast) => (
        <Toast key={toast.id} {...toast} onRemove={onRemove} />
      ))}
    </div>
  )
}

function Toast({ id, title, description, variant = 'info', onRemove }: ToastProps & { onRemove?: (id: string) => void }) {
  const bgColor = COLORS[variant].DEFAULT
  const iconMap = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ',
  }

  return (
    <div
      className={cn(
        'bg-white shadow-lg rounded-lg p-4',
        'border-l-4',
        'animate-in slide-in-from-right duration-300'
      )}
      style={{ borderColor: bgColor }}
    >
      <div className="flex items-start gap-3">
        <div
          className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white font-bold"
          style={{ backgroundColor: bgColor }}
        >
          {iconMap[variant]}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-sm text-gray-900">{title}</h4>
          {description && (
            <p className="mt-1 text-sm text-gray-600">{description}</p>
          )}
        </div>
        <button
          type="button"
          aria-label="Dismiss notification"
          onClick={() => onRemove?.(id)}
          className="flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  )
}
