import { useEffect, useId, useRef, type ReactNode } from 'react'
import Icon from './Icon'

interface ModalProps {
  title: string
  onClose: () => void
  children: ReactNode
  footer?: ReactNode
  maxWidth?: number
}

/** <dialog> nativo: atrapa el foco, cierra con Escape y devuelve el foco al botón que lo abrió. */
export default function Modal({ title, onClose, children, footer, maxWidth = 560 }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const tituloId = useId()

  useEffect(() => {
    const dialogo = ref.current
    dialogo?.showModal()
    return () => dialogo?.close()
  }, [])

  return (
    <dialog
      ref={ref}
      className="modal"
      style={{ maxWidth }}
      aria-labelledby={tituloId}
      onCancel={e => { e.preventDefault(); onClose() }}
      onClick={e => { if (e.target === ref.current) onClose() }}
    >
      <div className="modal-header">
        <h2 className="modal-title" id={tituloId}>{title}</h2>
        <button type="button" className="modal-close" aria-label="Cerrar" onClick={onClose}><Icon name="cerrar" /></button>
      </div>
      <div className="modal-body">{children}</div>
      {footer && <div className="modal-footer">{footer}</div>}
    </dialog>
  )
}
