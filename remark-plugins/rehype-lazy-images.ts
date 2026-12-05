import type { Root } from 'hast'
import { visit } from 'unist-util-visit'

/**
 * 给正文里的 `<img>` 补上原生懒加载属性。
 */
export default function rehypeLazyImages() {
  return (tree: Root) => {
    visit(tree, 'element', (node) => {
      if (node.tagName !== 'img') return

      const properties = (node.properties ??= {})
      if (properties.loading == null) properties.loading = 'lazy'
      if (properties.decoding == null) properties.decoding = 'async'
    })
  }
}
