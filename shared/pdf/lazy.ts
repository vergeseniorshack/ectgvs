// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { ComponentType } from 'react'

import type { PdfPreviewProps } from './types'

interface PdfPreviewModule {
  PdfPreview: ComponentType<PdfPreviewProps>
}

let modulePromise: Promise<PdfPreviewModule> | null = null

/**
 * Load pdf.js and the viewer (with its CSS and worker URL) once. A failed
 * load clears the cache so Retry can try again.
 */
export function loadPdfPreview(): Promise<PdfPreviewModule> {
  if (modulePromise === null) {
    modulePromise = import('./PdfPreview')
      .then((module) => ({ PdfPreview: module.PdfPreview }))
      .catch((cause: unknown) => {
        modulePromise = null
        throw cause
      })
  }
  return modulePromise
}
