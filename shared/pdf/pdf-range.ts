// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
// PDF-named aliases over the shared client range reader. The implementation
// moved to shared/client/file-range.ts when Office previews reused it.
export {
  FileRangeAbortError as PdfRangeAbortError,
  FileRangeError as PdfRangeError,
  FileSourceChangedError as PdfSourceChangedError,
  createFileRangeReader as createPdfRangeReader,
} from '../client/file-range'
export type {
  FileRangeFetch as PdfRangeFetch,
  FileRangeReader as PdfRangeReader,
  FileRangeReaderOptions as PdfRangeReaderOptions,
} from '../client/file-range'
