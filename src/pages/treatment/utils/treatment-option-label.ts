export function getOptionLabel(
  options: ReadonlyArray<{ label: string; value: string }>,
  value?: string,
) {
  return options.find((item) => item.value === value)?.label;
}
