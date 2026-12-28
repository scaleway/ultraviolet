import { describe, expect, it } from 'vitest'
import { minDateValidator } from '../minDate'

const hourInMs = 60 * 60 * 1000
const today = new Date('2000-01-01T12:00:00Z')
const twoHoursLater = new Date(today.getTime() + 2 * hourInMs)
const yesterday = new Date(today.getTime() - 24 * hourInMs)
const tomorrow = new Date(today.getTime() + 24 * hourInMs)

describe('minDate validator', () => {
  it('should invalidate the input', () => {
    const validator = minDateValidator(tomorrow)

    expect(validator(today)).toBe(false)
    expect(validator(twoHoursLater)).toBe(false)
    expect(validator(yesterday)).toBe(false)
  })

  it('should validate the input', () => {
    const validator = minDateValidator(yesterday)

    expect(validator(today)).toBe(true)
    expect(validator(tomorrow)).toBe(true)
    expect(validator(twoHoursLater)).toBe(true)
  })
})
