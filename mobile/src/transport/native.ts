// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { pinnedRequest, pinnedSocket } from 'icode-transport'
import type { Transport } from './types'

export const nativeTransport: Transport = {
  request: (input) => pinnedRequest(input),
  openSocket: (input, handlers) => pinnedSocket(input, handlers),
}
