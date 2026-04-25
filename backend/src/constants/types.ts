import { keyof } from 'zod'

export const TokenType = {
  ForgotPasswordToken: 'ForgotPasswordToken',
  AccessToken: 'AccessToken',
  RefreshToken: 'RefreshToken'
} as const

export const CategoryeType = {
  Income: 'income',
  Expense: 'expense'
} as const

export const CategoryTypeValues = [CategoryeType.Income, CategoryeType.Expense] as const
export const Role = {
  Owner: 'Owner',
  User: 'User'
} as const
