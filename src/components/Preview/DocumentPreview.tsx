import React, { useEffect } from 'react'

interface DocumentPreviewProps {
  content?: string
  layout?: string
}

const DocumentPreview: React.FC<DocumentPreviewProps> = ({ 
  content = '', 
  layout = 'web-article' 
}) => {
  useEffect(() => {
    // Load layout-specific CSS
    const loadLayoutCSS = async () => {
      try {
        // Remove existing layout CSS
        const existingLink = document.getElementById('layout-css')
        if (existingLink) {
          existingLink.remove()
        }

        // Add new layout CSS
        const link = document.createElement('link')
        link.id = 'layout-css'
        link.rel = 'stylesheet'
        link.href = `/src/styles/layouts/${layout}.css`
        document.head.appendChild(link)
      } catch (error) {
        console.error('Failed to load layout CSS:', error)
      }
    }

    loadLayoutCSS()
  }, [layout])

  return (
    <div className="h-full">
      <div className="bg-white border border-gray-200 rounded-lg p-6 h-full overflow-auto">
        {content ? (
          <div 
            className={`layout-${layout} prose max-w-none`}
            dangerouslySetInnerHTML={{ __html: content }}
          />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-500">
            <div className="text-center">
              <div className="text-4xl mb-4">📄</div>
              <p>マークダウンを入力するとプレビューが表示されます</p>
              <p className="text-sm mt-2">現在のレイアウト: <span className="font-semibold">{layout}</span></p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default DocumentPreview