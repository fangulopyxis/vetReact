const clsx = (...classes) =>
  classes
    .flat(Infinity)
    .filter((c) => c != null && c !== false && c !== true && String(c) !== '')
    .map((c) => (typeof c === 'string' ? c.trim() : String(c)))
    .join(' ')

export { clsx }
export default clsx
