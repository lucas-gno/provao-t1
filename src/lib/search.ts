import Fuse from 'fuse.js'
import type { ConvocadoMaster } from '../types'

export function createSearchIndex(items: ConvocadoMaster[]) {
  return new Fuse(items, {
    keys: [
      { name: 'nome', weight: 0.7 },
      { name: 'pedido', weight: 0.3 },
    ],
    threshold: 0.35,
    ignoreLocation: true,
    minMatchCharLength: 2,
  })
}
