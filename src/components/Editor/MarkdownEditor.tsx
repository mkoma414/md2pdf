import React, { useState, useRef, useEffect } from 'react'

interface MarkdownEditorProps {
  value?: string
  onChange?: (value: string) => void
}

const MarkdownEditor: React.FC<MarkdownEditorProps> = ({ 
  value = '', 
  onChange 
}) => {
  const [markdown, setMarkdown] = useState(value)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setMarkdown(value)
  }, [value])

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value
    setMarkdown(newValue)
    onChange?.(newValue)
  }

  const handleFileUpload = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const content = event.target?.result as string
        setMarkdown(content)
        onChange?.(content)
      }
      reader.readAsText(file)
    }
  }

  const loadSampleMarkdown = async () => {
    try {
      const response = await fetch('/sample.md')
      const sampleContent = await response.text()
      setMarkdown(sampleContent)
      onChange?.(sampleContent)
    } catch (error) {
      console.error('サンプルファイルの読み込みに失敗しました:', error)
      // Fallback sample content
      const fallbackSample = `# サンプルドキュメント

## はじめに

このサンプルは、LMS Document Formatterの機能を確認するためのものです。

### 基本的な記法

**太字** や *斜体* などの基本的な記法が使用できます。

### 色付きテキスト

<font color="#C76653">この文字は赤色で表示されます</font>

<font color="#2E8B57">この文字は緑色で表示されます</font>

### アイコン

<i class="icon information"></i> 重要な情報

<i class="icon pen"></i> 編集可能

### 表組み

| 項目 | 内容 | 備考 |
| :-- | :-- | :-- |
| 名前 | 山田太郎 | 管理者 |
| 年齢 | 25歳 | - |
| 部署 | 開発部 | エンジニア |

### コードブロック

\`\`\`javascript:サンプルコード
function hello(name) {
  console.log(\`Hello, \${name}!\`);
}
\`\`\`

### 引用

> これは重要なポイントです。

### リスト

- 項目1
- 項目2
- 項目3

以上がサンプルです。`
      setMarkdown(fallbackSample)
      onChange?.(fallbackSample)
    }
  }

  const clearEditor = () => {
    setMarkdown('')
    onChange?.('')
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="flex gap-2">
          <button 
            onClick={handleFileUpload}
            className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
          >
            📁 ファイル読込
          </button>
          <button 
            onClick={loadSampleMarkdown}
            className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
          >
            📝 サンプル
          </button>
          <button 
            onClick={clearEditor}
            className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
          >
            🗑️ クリア
          </button>
        </div>
        <div className="text-xs text-gray-500">
          {markdown.length} 文字
        </div>
      </div>
      
      <input
        ref={fileInputRef}
        type="file"
        accept=".md,.txt"
        onChange={handleFileChange}
        className="hidden"
      />
      
      <textarea
        value={markdown}
        onChange={handleChange}
        placeholder="マークダウンテキストを入力してください...

サポートしているカスタム記法:
• <font color='#color'>色付きテキスト</font>
• <i class='icon name'></i> アイコン
• ```language:title でコードブロック
• 標準的な表組み、リスト、引用など"
        className="flex-1 w-full p-4 border border-gray-300 rounded-lg resize-none font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
    </div>
  )
}

export default MarkdownEditor