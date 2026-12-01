import type { Service } from '@/lib/data/services'

export type PricingCurrency = 'NGN' | 'USD' | 'EUR' | 'CAD' | 'AUD' | 'NZD'

type ConvertedCurrency = Exclude<PricingCurrency, 'NGN' | 'USD'>

type HeaderReader = {
  get(name: string): string | null
}

const COUNTRY_HEADERS = ['x-vercel-ip-country', 'cf-ipcountry', 'x-country-code'] as const

const EUROPEAN_COUNTRIES = new Set([
  'AD',
  'AL',
  'AT',
  'BA',
  'BE',
  'BG',
  'BY',
  'CH',
  'CY',
  'CZ',
  'DE',
  'DK',
  'EE',
  'ES',
  'FI',
  'FR',
  'GB',
  'GR',
  'HR',
  'HU',
  'IE',
  'IS',
  'IT',
  'LI',
  'LT',
  'LU',
  'LV',
  'MC',
  'MD',
  'ME',
  'MK',
  'MT',
  'NL',
  'NO',
  'PL',
  'PT',
  'RO',
  'RS',
  'RU',
  'SE',
  'SI',
  'SK',
  'SM',
  'TR',
  'UA',
  'VA',
  'XK',
])

const CONVERSION_RATES: Record<ConvertedCurrency, number> = {
  EUR: 0.92,
  CAD: 1.37,
  AUD: 1.52,
  NZD: 1.65,
}

const CURRENCY_FORMATTERS: Record<Exclude<PricingCurrency, 'NGN'>, Intl.NumberFormat> = {
  USD: new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }),
  EUR: new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }),
  CAD: new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'CAD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }),
  AUD: new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'AUD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }),
  NZD: new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'NZD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }),
}

/** Reads the visitor country from Vercel, Cloudflare, or a custom geo header. */
export function getCountryFromHeaders(headers: HeaderReader): string | null {
  for (const headerName of COUNTRY_HEADERS) {
    const value = headers.get(headerName)?.trim().toUpperCase()
    if (value && value !== 'XX') return value
  }
  return null
}

export function getCurrencyForCountry(country: string | null | undefined): PricingCurrency {
  if (!country) return 'USD'

  const code = country.trim().toUpperCase()
  if (code === 'NG') return 'NGN'
  if (EUROPEAN_COUNTRIES.has(code)) return 'EUR'
  if (code === 'CA') return 'CAD'
  if (code === 'AU') return 'AUD'
  if (code === 'NZ') return 'NZD'

  return 'USD'
}

export function getPricingCurrencyFromHeaders(headers: HeaderReader): PricingCurrency {
  return getCurrencyForCountry(getCountryFromHeaders(headers))
}

function parseUsdRate(rate: string): { amount: number; suffix: string } {
  const numericPart = rate.replace(/[^0-9.]/g, '')
  return {
    amount: numericPart ? Number(numericPart) : Number.NaN,
    suffix: rate.includes('+') ? '+' : '',
  }
}

function formatRate(usdRate: string | undefined, nairaRate: string | undefined, currency: PricingCurrency) {
  if (currency === 'NGN') return nairaRate
  if (!usdRate) return nairaRate

  const { amount, suffix } = parseUsdRate(usdRate)
  if (!Number.isFinite(amount)) return nairaRate

  const convertedAmount = currency === 'USD' ? amount : amount * CONVERSION_RATES[currency]
  return `${CURRENCY_FORMATTERS[currency].format(convertedAmount)}${suffix}`
}

/** Returns a display-ready copy of a service with prices in the visitor's currency. */
export function localizeService(service: Service, currency: PricingCurrency): Service {
  if (currency === 'NGN') return service

  return {
    ...service,
    startingPrice: formatRate(service.startingUsdPrice, service.startingPrice, currency),
    packages: service.packages.map((pkg) => ({
      ...pkg,
      price: formatRate(pkg.usdPrice, pkg.price, currency) ?? pkg.price,
      altPrice: pkg.altPrice ? formatRate(pkg.usdAltPrice, pkg.altPrice, currency) : undefined,
    })),
  }
}
