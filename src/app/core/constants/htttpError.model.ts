export interface HttpError {
  headers: Headers
  status: number
  statusText: string
  url: string
  ok: boolean
  name: string
  message: string
  error: Error
}

export interface Headers {
  normalizedNames: NormalizedNames
  lazyUpdate: any
}

export interface NormalizedNames {}

export interface Error {
  name: string
  message: string
  stack: string
  errors: FormError[]
}

export interface FormError {
  target: Target
  value: string
  property: string
  children: any[]
  constraints: Constraints
}

export interface Target {
  id: string
  name: string
  description: string
  logo: string
  date_release: string
  date_revision: string
}

export interface Constraints {
  isNotEmpty?: string
  minLength?: string
}
