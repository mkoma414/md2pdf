import React, { useState } from 'react'

interface LayoutSelectorProps {
  onLayoutChange?: (layout: string) => void
}

const LayoutSelector: React.FC<LayoutSelectorProps> = ({ onLayoutChange }) => {
  const [selectedLayout, setSelectedLayout] = useState('web-article')
  const [showDescription, setShowDescription] = useState(false)

  const layouts = [
    { 
      id: 'web-article', 
      name: 'Web記事風', 
      description: '一般的なWeb記事レイアウト。読みやすさを重視した標準的なデザイン',
      icon: '📄'
    },
    { 
      id: 'slide', 
      name: 'スライド風', 
      description: 'プレゼンテーション形式。大きなフォントと視覚的なレイアウト',
      icon: '📊'
    },
    { 
      id: 'educational', 
      name: '教材風', 
      description: '学習教材向けレイアウト。情報整理と読みやすさを重視',
      icon: '📚'
    }
  ]

  const handleLayoutChange = (layoutId: string) => {
    setSelectedLayout(layoutId)
    onLayoutChange?.(layoutId)
  }

  const currentLayout = layouts.find(layout => layout.id === selectedLayout)

  return (
    <div className="flex items-center gap-4">
      <label className="text-sm font-medium text-gray-700">レイアウト:</label>
      
      <div className="relative">
        <select 
          value={selectedLayout}
          onChange={(e) => handleLayoutChange(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
          onMouseEnter={() => setShowDescription(true)}
          onMouseLeave={() => setShowDescription(false)}
        >
          {layouts.map((layout) => (
            <option key={layout.id} value={layout.id}>
              {layout.icon} {layout.name}
            </option>
          ))}
        </select>
        
        {showDescription && currentLayout && (
          <div className="absolute top-full left-0 mt-2 p-3 bg-gray-900 text-white text-xs rounded-lg shadow-lg z-10 w-64">
            <div className="font-semibold mb-1">{currentLayout.icon} {currentLayout.name}</div>
            <div>{currentLayout.description}</div>
          </div>
        )}
      </div>
      
      <div className="flex gap-2">
        <button 
          className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors flex items-center gap-1"
          title="フォント設定（開発予定）"
        >
          🎨 フォント設定
        </button>
        <button 
          className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors flex items-center gap-1"
          title="改ページ設定（開発予定）"
        >
          📄 改ページ設定
        </button>
      </div>
      
      <div className="text-xs text-gray-500 ml-2">
        現在: {currentLayout?.name}
      </div>
    </div>
  )
}

export default LayoutSelector