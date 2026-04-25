import jwt, { SignOptions } from 'jsonwebtoken'
import { StringValue } from 'ms'
import { TokenType } from '~/constants/types.js'
import { TokenPayload } from '~/types/jwt.types.js'

// helper đảm bảo env không undefined
export const getEnv = (key: string): string => {
  const value = process.env[key]
  if (!value) throw new Error(`${key} is not defined`)
  return value
}

// ===== ACCESS TOKEN =====
export const signAccessToken = (
  payload: Pick<TokenPayload, 'userId' | 'role'> & { exp?: number },
  options?: SignOptions
) => {
  const { exp, ...rest } = payload

  const signOptions: SignOptions = exp
    ? {
        algorithm: 'HS256',
        ...options
      }
    : {
        algorithm: 'HS256',
        expiresIn: getEnv('ACCESS_TOKEN_EXPIRES_IN') as StringValue,
        ...options
      }

  return jwt.sign(
    {
      ...rest,
      tokenType: TokenType.AccessToken,
      ...(exp && { exp })
    },
    getEnv('ACCESS_TOKEN_SECRET'),
    signOptions
  )
}

// ===== REFRESH TOKEN =====
export const signRefreshToken = (
  payload: Pick<TokenPayload, 'userId' | 'role'> & {
    exp?: number
  },
  options?: SignOptions
) => {
  const { exp, ...rest } = payload

  const signOptions: SignOptions = exp
    ? {
        algorithm: 'HS256' as const,
        ...(options || {})
      }
    : {
        algorithm: 'HS256' as const,
        expiresIn: getEnv('REFRESH_TOKEN_EXPIRES_IN') as StringValue,
        ...(options || {})
      }

  return jwt.sign(
    {
      ...rest,
      tokenType: TokenType.RefreshToken,
      ...(exp && { exp })
    },
    getEnv('REFRESH_TOKEN_SECRET'),
    signOptions
  )
}

// ===== VERIFY ACCESS TOKEN =====
export const verifyAccessToken = (token: string) => {
  return jwt.verify(token, getEnv('ACCESS_TOKEN_SECRET')) as TokenPayload
}

// ===== VERIFY REFRESH TOKEN =====
export const verifyRefreshToken = (token: string) => {
  return jwt.verify(token, getEnv('REFRESH_TOKEN_SECRET')) as TokenPayload
}
