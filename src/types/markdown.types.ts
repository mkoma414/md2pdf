export interface MarkdownContent {
  raw: string
  html: string
}

export interface LayoutSettings {
  type: 'web-article' | 'slide' | 'educational'
  fontSize: number
  fontFamily: string
  lineHeight: number
  pageMargin: {
    top: number
    right: number
    bottom: number
    left: number
  }
}

export interface PageBreakSettings {
  auto: boolean
  beforeHeading: boolean
  afterSection: boolean
  manualBreaks: number[]
}

export interface PDFSettings {
  format: 'A4' | 'A3' | 'Letter'
  orientation: 'portrait' | 'landscape'
  includePageNumbers: boolean
  includeTableOfContents: boolean
  includeBookmarks: boolean
}

export interface AppState {
  markdown: string
  htmlContent: string
  layoutSettings: LayoutSettings
  pageBreakSettings: PageBreakSettings
  pdfSettings: PDFSettings
}