import { PDFSettings } from '../types/markdown.types'

export interface PDFGenerationOptions {
  html: string
  settings: PDFSettings
  css?: string
}

export async function generatePDF(options: PDFGenerationOptions): Promise<void> {
  const { html, settings, css = '' } = options
  
  // Create a new window for PDF generation
  const printWindow = window.open('', '_blank', 'width=1200,height=800')
  
  if (!printWindow) {
    throw new Error('PDF生成用のウィンドウを開けませんでした')
  }

  const timestamp = new Date().toLocaleDateString('ja-JP')
  const pageTitle = extractTitle(html) || 'Document'

  const fullHTML = `
    <!DOCTYPE html>
    <html lang="ja">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${pageTitle}</title>
      <style>
        ${getDefaultPrintStyles()}
        ${css}
        ${getLayoutSpecificStyles()}
      </style>
    </head>
    <body>
      <div class="document-container">
        ${settings.includeTableOfContents ? generateTableOfContents(html) : ''}
        <div class="document-content">
          ${html}
        </div>
        ${settings.includePageNumbers ? getFooterHTML(timestamp) : ''}
      </div>
      ${settings.includePageNumbers ? getPageNumbersScript() : ''}
    </body>
    </html>
  `

  printWindow.document.write(fullHTML)
  printWindow.document.close()

  // Wait for content to load then trigger print
  printWindow.onload = () => {
    setTimeout(() => {
      printWindow.print()
      // Don't close automatically - let user decide
    }, 1000)
  }
}

function getDefaultPrintStyles(): string {
  return `
    @page {
      size: A4;
      margin: 2cm;
    }
    
    body {
      font-family: 'Hiragino Sans', 'Yu Gothic', 'Meiryo', sans-serif;
      line-height: 1.6;
      color: #333;
    }
    
    .page-break {
      page-break-before: always;
    }
    
    .heading-1 {
      page-break-before: always;
      font-size: 2em;
      margin: 1em 0 0.5em 0;
      color: #2c3e50;
    }
    
    .heading-1:first-child {
      page-break-before: avoid;
    }
    
    .heading-2 {
      font-size: 1.5em;
      margin: 1.5em 0 0.5em 0;
      color: #34495e;
      border-bottom: 2px solid #3498db;
      padding-bottom: 0.3em;
    }
    
    .heading-3 {
      font-size: 1.25em;
      margin: 1.25em 0 0.5em 0;
      color: #2c3e50;
    }
    
    .custom-table {
      width: 100%;
      border-collapse: collapse;
      margin: 1em 0;
    }
    
    .custom-table th,
    .custom-table td {
      border: 1px solid #ddd;
      padding: 0.75em;
      text-align: left;
    }
    
    .custom-table th {
      background-color: #f5f5f5;
      font-weight: bold;
    }
    
    .code-block {
      margin: 1em 0;
      border: 1px solid #e1e1e1;
      border-radius: 4px;
      overflow: hidden;
    }
    
    .code-title {
      background-color: #f8f8f8;
      padding: 0.5em 1em;
      font-weight: bold;
      border-bottom: 1px solid #e1e1e1;
      font-size: 0.9em;
    }
    
    .code-block pre {
      margin: 0;
      padding: 1em;
      background-color: #f8f8f8;
      overflow-x: auto;
    }
    
    .code-block code {
      font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
      font-size: 0.9em;
    }
    
    .icon {
      display: inline-block;
      width: 1em;
      height: 1em;
      margin: 0 0.25em;
    }
    
    .icon.information::before {
      content: "ℹ️";
    }
    
    .icon.pen::before {
      content: "✏️";
    }
    
    img {
      max-width: 100%;
      height: auto;
      margin: 1em 0;
    }
    
    blockquote {
      margin: 1em 0;
      padding: 0.5em 1em;
      border-left: 4px solid #3498db;
      background-color: #f8f9fa;
    }
    
    ul, ol {
      margin: 1em 0;
      padding-left: 2em;
    }
    
    li {
      margin: 0.5em 0;
    }
    
    @media print {
      body {
        font-size: 12pt;
      }
      
      .no-print {
        display: none !important;
      }
      
      a {
        color: #000 !important;
        text-decoration: none !important;
      }
      
      .page-break {
        page-break-before: always;
      }
      
      .heading-1 {
        page-break-after: avoid;
      }
      
      .heading-2,
      .heading-3 {
        page-break-after: avoid;
      }
      
      .table-wrapper {
        page-break-inside: avoid;
      }
      
      .code-block {
        page-break-inside: avoid;
      }
    }
  `
}

function extractTitle(html: string): string | null {
  const h1Match = html.match(/<h1[^>]*>([^<]+)<\/h1>/)
  return h1Match ? h1Match[1] : null
}

function generateTableOfContents(html: string): string {
  const headingRegex = /<h([1-6])[^>]*id="([^"]*)"[^>]*>([^<]*)<\/h[1-6]>/g
  const headings: Array<{level: number, id: string, text: string}> = []
  
  let match
  while ((match = headingRegex.exec(html)) !== null) {
    headings.push({
      level: parseInt(match[1]),
      id: match[2],
      text: match[3]
    })
  }
  
  if (headings.length === 0) return ''
  
  let tocHTML = '<div class="table-of-contents"><h2>目次</h2><ul class="toc-list">'
  
  headings.forEach(heading => {
    const indent = 'margin-left: ' + ((heading.level - 1) * 20) + 'px'
    tocHTML += `<li style="${indent}"><a href="#${heading.id}">${heading.text}</a></li>`
  })
  
  tocHTML += '</ul></div><div class="page-break"></div>'
  return tocHTML
}

function getFooterHTML(timestamp: string): string {
  return `
    <div class="document-footer">
      <div class="footer-content">
        <span>生成日: ${timestamp}</span>
        <span>LMS Document Formatter</span>
      </div>
    </div>
  `
}

function getLayoutSpecificStyles(): string {
  return `
    .document-container {
      max-width: none;
      margin: 0;
      padding: 0;
    }
    
    .table-of-contents {
      margin-bottom: 2rem;
      padding: 1rem;
      background-color: #f9f9f9;
      border-radius: 8px;
    }
    
    .table-of-contents h2 {
      margin-top: 0;
      color: #2c3e50;
      border-bottom: 2px solid #3498db;
      padding-bottom: 0.5rem;
    }
    
    .toc-list {
      list-style: none;
      padding: 0;
    }
    
    .toc-list li {
      margin: 0.5rem 0;
      border-bottom: 1px dotted #ccc;
      padding-bottom: 0.25rem;
    }
    
    .toc-list a {
      text-decoration: none;
      color: #2c3e50;
    }
    
    .toc-list a:hover {
      color: #3498db;
    }
    
    .document-footer {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      height: 30px;
      border-top: 1px solid #ccc;
      background: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.8rem;
      color: #666;
    }
    
    .footer-content {
      display: flex;
      justify-content: space-between;
      width: 100%;
      max-width: 800px;
      padding: 0 2rem;
    }
    
    @media print {
      .document-footer {
        position: static;
        margin-top: 2rem;
        border-top: 1px solid #ccc;
        padding: 1rem 0;
      }
    }
  `
}

function getPageNumbersScript(): string {
  return `
    <script>
      window.onload = function() {
        const style = document.createElement('style');
        style.textContent = \`
          @page {
            @bottom-center {
              content: "- " counter(page) " -";
              font-size: 12px;
              color: #666;
            }
          }
        \`;
        document.head.appendChild(style);
      };
    </script>
  `
}