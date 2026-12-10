// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export type Role = 'admin' | 'member'
export type UserStatus = 'active' | 'disabled'

export interface User {
  id: string
  name: string
  username: string
  role: Role
  status: UserStatus
  mustChangePassword: boolean
  createdAt: string
  updatedAt: string
  lastLoginAt: string | null
}
