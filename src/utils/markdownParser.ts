import { marked } from 'marked'

export interface CustomRenderer {
  coloredText: (text: string, color: string) => string
  icon: (className: string) => string
  codeBlock: (code: string, language?: string, title?: string) => string
}

const customRenderer: CustomRenderer = {
  coloredText: (text: string, color: string) => {
    return `<span style="color: ${color}">${text}</span>`
  },
  
  icon: (className: string) => {
    return `<i class="${className}"></i>`
  },
  
  codeBlock: (code: string, language = '', title = '') => {
    const titleHtml = title ? `<div class="code-title">${title}</div>` : ''
    return `<div class="code-block">
      ${titleHtml}
      <pre><code class="language-${language}">${code}</code></pre>
    </div>`
  }
}

export function parseMarkdown(markdown: string): string {
  let processedMarkdown = markdown

  // カスタム記法の処理
  // 1. 色付きテキスト: <font color="#color">text</font>
  processedMarkdown = processedMarkdown.replace(
    /<font color="([^"]+)">([^<]+)<\/font>/g,
    (match, color, text) => customRenderer.coloredText(text, color)
  )

  // 2. アイコン: <i class="icon name"></i>
  processedMarkdown = processedMarkdown.replace(
    /<i class="([^"]+)"><\/i>/g,
    (match, className) => customRenderer.icon(className)
  )

  // 3. コードブロック with title: ```language:title
  processedMarkdown = processedMarkdown.replace(
    /```(\w+):([^\n]+)\n([\s\S]*?)```/g,
    (match, language, title, code) => customRenderer.codeBlock(code.trim(), language, title)
  )

  // 標準マークダウンの処理
  const renderer = new marked.Renderer()
  
  // カスタムレンダラーの設定
  renderer.table = (header: string, body: string) => {
    return `<div class="table-wrapper">
      <table class="custom-table">
        <thead>${header}</thead>
        <tbody>${body}</tbody>
      </table>
    </div>`
  }

  renderer.heading = (text: string, level: number) => {
    const id = text.toLowerCase().replace(/[^\w]+/g, '-')
    return `<h${level} id="${id}" class="heading-${level}">${text}</h${level}>`
  }

  marked.setOptions({
    renderer,
    gfm: true,
    breaks: true,
    sanitize: false
  })

  return marked(processedMarkdown)
}

export function extractTableOfContents(html: string): Array<{id: string, text: string, level: number}> {
  const headingRegex = /<h([1-6])[^>]*id="([^"]*)"[^>]*>([^<]*)<\/h[1-6]>/g
  const toc: Array<{id: string, text: string, level: number}> = []
  
  let match
  while ((match = headingRegex.exec(html)) !== null) {
    toc.push({
      level: parseInt(match[1]),
      id: match[2],
      text: match[3]
    })
  }
  
  return toc
}