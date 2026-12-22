/**
 * The chapter that waits behind the opening film's doors. It is pulled up under
 * the end of the opening and pinned in place, so instead of scrolling up from
 * below it opens out from the doorway (Opening drives `--door` on the root).
 * The trailing spacer gives the pinned view the scroll distance it needs.
 */
export default function DoorReveal({ id, children }) {
  return (
    <div id={id} className="door-reveal">
      <div className="door-reveal__view">{children}</div>
      <div className="door-reveal__run" aria-hidden="true" />
    </div>
  )
}
