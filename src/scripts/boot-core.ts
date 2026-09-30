type Root = { dataset: Record<string, string | undefined> }

/** Switch to full motion only once the cinematic layer has actually started; otherwise stay lite. */
export async function enterFull(root: Root, start: () => Promise<void>): Promise<void> {
  try {
    await start()
    root.dataset.motion = 'full'
  } catch {
    root.dataset.motion = 'lite'
  }
}

/** Calls `cb` once on the first of `events` on `target`; returns a cancel function. */
export function onFirstInteraction(target: EventTarget, events: string[], cb: () => void): () => void {
  let done = false
  const handler = () => {
    if (done) return
    done = true
    cancel()
    cb()
  }
  const cancel = () => {
    for (const e of events) target.removeEventListener(e, handler)
  }
  for (const e of events) target.addEventListener(e, handler, { passive: true } as AddEventListenerOptions)
  return () => {
    done = true
    cancel()
  }
}
