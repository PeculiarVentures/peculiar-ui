/**
 * Reading a dimension property makes the browser recalculate layout,
 * so that a transition starts from the styles set just before.
 */
export function reflow(node: HTMLElement): number {
  return node.offsetHeight;
}
