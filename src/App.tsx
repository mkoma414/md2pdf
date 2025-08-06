import React, { useState, useEffect } from 'react'
import MarkdownEditor from './components/Editor/MarkdownEditor'
import DocumentPreview from './components/Preview/DocumentPreview'
import LayoutSelector from './components/Settings/LayoutSelector'
import { parseMarkdown } from './utils/markdownParser'
import { generatePDF } from './utils/pdfGenerator'
import { LayoutSettings, PDFSettings } from './types/markdown.types'

function App() {
  const [markdown, setMarkdown] = useState('')
  const [htmlContent, setHtmlContent] = useState('')
  const [currentLayout, setCurrentLayout] = useState<string>('web-article')

  const defaultPDFSettings: PDFSettings = {
    format: 'A4',
    orientation: 'portrait',
    includePageNumbers: true,
    includeTableOfContents: false,
    includeBookmarks: false
  }

  useEffect(() => {
    if (markdown) {
      const html = parseMarkdown(markdown)
      setHtmlContent(html)
    } else {
      setHtmlContent('')
    }
  }, [markdown])

  const handleMarkdownChange = (value: string) => {
    setMarkdown(value)
  }

  const handleLayoutChange = (layout: string) => {
    setCurrentLayout(layout)
  }

  const handlePDFGenerate = async () => {
    if (!htmlContent) {
      alert('出力するコンテンツがありません')
      return
    }

    try {
      await generatePDF({
        html: `<div class="layout-${currentLayout}">${htmlContent}</div>`,
        settings: defaultPDFSettings,
        css: await loadLayoutCSS(currentLayout)
      })
    } catch (error) {
      console.error('PDF生成エラー:', error)
      alert('PDF生成中にエラーが発生しました')
    }
  }

  const loadLayoutCSS = async (layout: string): Promise<string> => {
    try {
      const response = await fetch(`/src/styles/layouts/${layout}.css`)
      return await response.text()
    } catch (error) {
      console.error('CSSの読み込みエラー:', error)
      return ''
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <h1 className="text-2xl font-bold text-gray-900">LMS Document Formatter</h1>
      </header>

      {/* Main Content */}
      <div className="flex-1 grid grid-cols-2 gap-6 p-6 h-[calc(100vh-80px)]">
        {/* Editor Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="border-b border-gray-200 px-4 py-3">
            <h2 className="text-lg font-semibold text-gray-800">エディタ</h2>
          </div>
          <div className="p-4 h-[calc(100%-60px)]">
            <MarkdownEditor value={markdown} onChange={handleMarkdownChange} />
          </div>
        </div>

        {/* Preview Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="border-b border-gray-200 px-4 py-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-800">プレビュー</h2>
            <div className="flex gap-3">
              <button 
                onClick={handlePDFGenerate}
                className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
              >
                PDF出力
              </button>
              <button className="px-4 py-2 border border-gray-300 text-gray-700 text-sm rounded-lg hover:bg-gray-50 transition-colors">
                設定保存
              </button>
            </div>
          </div>
          <div className="p-4 h-[calc(100%-60px)] overflow-auto">
            <DocumentPreview content={htmlContent} layout={currentLayout} />
          </div>
        </div>
      </div>

      {/* Settings Panel */}
      <div className="bg-white border-t border-gray-200 px-6 py-4">
        <LayoutSelector onLayoutChange={handleLayoutChange} />
      </div>
    </div>
  )
}

export default App