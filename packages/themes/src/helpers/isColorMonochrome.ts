import type { ExtendedColor, Monochrome } from '../constants'

const monochromes = new Set<ExtendedColor>(['black', 'white'])

export const isColorMonochrome = (color?: ExtendedColor): color is Monochrome => {
  if (color) {
    return monochromes.has(color)
  }

  return false
}
