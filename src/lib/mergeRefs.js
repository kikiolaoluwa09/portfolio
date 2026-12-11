function assignRef(ref, value) {
  if (typeof ref === 'function') ref(value)
  else if (ref) ref.current = value
}

/**
 * Combines several refs (objects or callbacks) into one callback ref.
 * Memoise the result (useMemo) so React doesn't detach/reattach every render.
 */
export function mergeRefs(...refs) {
  return (node) => {
    refs.forEach((ref) => assignRef(ref, node))
    return () => refs.forEach((ref) => assignRef(ref, null))
  }
}
