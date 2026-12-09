type SliderOption = { value: number; label?: string }

/**
 * Value announced by assistive technologies. Option scales announce their label (or the
 * raw option value when unlabeled); other sliders append the unit when one is provided.
 */
export const getAnnouncedValue = (
  options: SliderOption[] | undefined,
  defaultScale: boolean,
  index: number,
  unit?: string,
) => {
  if (options && !defaultScale) {
    return options[index]?.label || String(options[index]?.value)
  }

  return unit ? `${index} ${unit}` : undefined
}

export const getAccessibleName = (
  label: string | undefined,
  accessibleLabel: string | undefined,
  name: string | undefined,
  part?: 'minimum' | 'maximum',
) => {
  const baseName = label ?? accessibleLabel ?? name

  if (!baseName) {
    return undefined
  }

  return part ? `${baseName}, ${part}` : baseName
}
