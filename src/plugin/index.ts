import type { Context } from '@deepseek-ai/cordis'
import { BiCanvasEngine } from '../core/engine.js'
import { createTools } from './tools.js'

export const name = 'dsh-bi-canvas'
export const inject = ['tools']

export * from '../core/engine.js'

export async function apply(ctx: Context): Promise<void> {
  const fiber = (ctx as { fiber?: { isDisposed?: boolean; uid?: number | null; signal?: AbortSignal } }).fiber
  if (fiber?.isDisposed || fiber?.signal?.aborted || fiber?.uid === null) return

  const engine = new BiCanvasEngine()
  const host = ctx as unknown as {
    tools?: { register: (tool: unknown) => (() => void) | void }
    effect?: (callback: () => (() => void) | void, label?: string) => void
  }

  const registerTools = () => {
    const disposers = createTools(engine, fiber?.signal).map((tool) => host.tools?.register(tool))
    return () => {
      for (let i = disposers.length - 1; i >= 0; i -= 1) {
        const dispose = disposers[i]
        if (typeof dispose === 'function') dispose()
      }
    }
  }

  if (typeof host.effect === 'function') host.effect(registerTools, 'dsh-bi-canvas: tools')
  else registerTools()
}
