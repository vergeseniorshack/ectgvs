// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { User } from './user'

export type { Role, User, UserStatus } from './user'

export interface AuthStatus {
  setupRequired: boolean
  authenticated: boolean
  user?: User
  mustChangePassword?: boolean
}
