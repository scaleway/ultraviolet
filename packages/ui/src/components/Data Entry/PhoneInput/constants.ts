export const INPUT_SIZE_HEIGHT = {
  large: '600',
  medium: '500',
  small: '400', // sizing theme tokens key
} as const

// Uses the runtime default locale for the country name (default behavior when undefined locale)
const countryNames = new Intl.DisplayNames(undefined, { type: 'region' })

export const getCountryName = (country: string): string => {
  try {
    return countryNames.of(country) ?? country
  } catch {
    return country
  }
}
