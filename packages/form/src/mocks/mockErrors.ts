import type { FormErrors, MetaField } from '../types'

export const DEFAULT_REGEX = {
  emailRegex: /^[&a-zA-Z0-9.!#$%’*+\/=?^_`\{\|\}~\-]+@[a-zA-Z0-9\-]+(?:\.[a-zA-Z0-9\-]+)*$/v,
  alpha: /^[a-zA-Z]*$/v,
  accessKeyRegex: /^SCW[A-Z0-9]{17}$/i,
}

export const mapRegexMessage = new Map<RegExp, (translateProps: MetaField) => string>([
  [DEFAULT_REGEX.emailRegex, ({ label, value }) => `label:${label}, should be an email. Value:${value}`],
  [DEFAULT_REGEX.alpha, ({ label, value }) => `label: ${label}, should be alpha. Value:${value}`],
  [DEFAULT_REGEX.accessKeyRegex, ({ label, value }) => `label:${label}, should be an accessKeyRegex. Value:${value}`],
])

const patternError = (metaField: MetaField): string => {
  const { value, label } = metaField

  const stringValue = metaField.value?.toString() ?? ''

  const matchingRegex = metaField.regex?.find(localRegex =>
    Array.isArray(localRegex) ? localRegex.find(orRegex => !orRegex.test(stringValue)) : !localRegex.test(stringValue),
  )

  const message = matchingRegex
    ? // oxlint-disable-next-line unicorn/no-nested-ternary
      Array.isArray(matchingRegex)
      ? matchingRegex.map(reg => mapRegexMessage.get(reg)).find(m => m !== undefined)
      : mapRegexMessage.get(matchingRegex)
    : undefined

  const defaultTranslateRegexError = `This field should match the regex ${(metaField.regex ?? [])
    .map(r => (Array.isArray(r) ? r.map(nestedRegex => nestedRegex.source).join(' or ') : r.source))
    .join(' and ')}`

  return message ? message({ label, value }) : defaultTranslateRegexError
}

export const mockErrors: FormErrors = {
  isNumber: () => 'This field should be a number',
  isInteger: () => 'This field should be an integer',
  max: ({ max }) => `This field is too high (maximum is : ${max})`,
  maxDate: ({ maxDate }) => `Date must be lower than ${maxDate?.toString()}`,
  maxLength: ({ maxLength }) => `This field should have a length lower than ${maxLength}`,
  min: ({ min }) => `This field is too low (minimum is: ${min})`,
  minDate: ({ minDate }) => `Date must be greater than ${minDate?.toString()}`,
  minLength: ({ minLength }) => `This field should have a length greater than ${minLength}`,
  pattern: patternError,
  required: () => 'This field is required',
}
