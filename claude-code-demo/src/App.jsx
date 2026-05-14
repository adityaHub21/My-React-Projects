import { useState, useCallback } from 'react'
import { PDFDocument } from 'pdf-lib'
import './App.css'

function App() {
  const [pdfs, setPdfs] = useState([])
  const [isDragging, setIsDragging] = useState(false)
  const [isMerging, setIsMerging] = useState(false)
  const [mergeProgress, setMergeProgress] = useState('')
  const [mergedPdfUrl, setMergedPdfUrl] = useState(null)

  const handleDragOver = useCallback((e) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    setIsDragging(false)
    setMergedPdfUrl(null)
    
    const files = Array.from(e.dataTransfer.files).filter(
      file => file.type === 'application/pdf'
    )
    
    if (files.length > 0) {
      setPdfs(prev => [...prev, ...files.map(file => ({
        id: Math.random().toString(36).substr(2, 9),
        file,
        name: file.name,
        size: (file.size / 1024 / 1024).toFixed(2)
      }))])
    }
  }, [])

  const handleFileSelect = (e) => {
    setMergedPdfUrl(null)
    const files = Array.from(e.target.files).filter(
      file => file.type === 'application/pdf'
    )
    
    if (files.length > 0) {
      setPdfs(prev => [...prev, ...files.map(file => ({
        id: Math.random().toString(36).substr(2, 9),
        file,
        name: file.name,
        size: (file.size / 1024 / 1024).toFixed(2)
      }))])
    }
  }

  const removePdf = (id) => {
    setPdfs(prev => prev.filter(pdf => pdf.id !== id))
    setMergedPdfUrl(null)
  }

  const movePdf = (fromIndex, toIndex) => {
    if (toIndex < 0 || toIndex >= pdfs.length) return
    const newPdfs = [...pdfs]
    const [moved] = newPdfs.splice(fromIndex, 1)
    newPdfs.splice(toIndex, 0, moved)
    setPdfs(newPdfs)
    setMergedPdfUrl(null)
  }

  const handleMerge = async () => {
    if (pdfs.length < 2) return
    
    setIsMerging(true)
    setMergeProgress('Initializing...')
    setMergedPdfUrl(null)
    
    try {
      // Create a new PDF document
      const mergedPdf = await PDFDocument.create()
      
      for (let i = 0; i < pdfs.length; i++) {
        setMergeProgress(`Processing file ${i + 1} of ${pdfs.length}...`)
        
        // Read the file as ArrayBuffer
        const arrayBuffer = await pdfs[i].file.arrayBuffer()
        
        // Load the PDF
        const pdf = await PDFDocument.load(arrayBuffer)
        
        // Copy all pages
        const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices())
        
        // Add pages to the merged document
        copiedPages.forEach((page) => {
          mergedPdf.addPage(page)
        })
      }
      
      setMergeProgress('Saving merged PDF...')
      
      // Save the merged PDF
      const mergedPdfBytes = await mergedPdf.save()
      
      // Create a blob and URL
      const blob = new Blob([mergedPdfBytes], { type: 'application/pdf' })
      const url = URL.createObjectURL(blob)
      
      setMergedPdfUrl(url)
      setMergeProgress('')
    } catch (error) {
      console.error('Error merging PDFs:', error)
      alert('Error merging PDFs. Please try again.')
      setMergeProgress('')
    }
    
    setIsMerging(false)
  }

  const downloadMergedPdf = () => {
    if (mergedPdfUrl) {
      const link = document.createElement('a')
      link.href = mergedPdfUrl
      link.download = 'merged.pdf'
      link.click()
    }
  }

  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <svg className="logo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
              <polyline points="10 9 9 9 8 9"/>
            </svg>
            <span>PDF Merger</span>
          </div>
          <div className="nav-links">
            <a href="#" className="nav-link active">Home</a>
            <a href="#" className="nav-link">How to Use</a>
            <a href="#" className="nav-link">About</a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        <div className="hero-section">
          <h1 className="hero-title">Merge PDF Files</h1>
          <p className="hero-subtitle">
            Combine multiple PDF documents into a single file. 
            Simple, fast, and free.
          </p>
        </div>

        {/* Drop Zone */}
        <div 
          className={`drop-zone ${isDragging ? 'dragging' : ''}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <input 
            type="file" 
            id="file-input" 
            accept=".pdf" 
            multiple 
            onChange={handleFileSelect}
            hidden
          />
          <label htmlFor="file-input" className="drop-content">
            <svg className="upload-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="17 8 12 3 7 8"/>
              <line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
            <span className="drop-text">Drag & drop PDF files here</span>
            <span className="drop-subtext">or click to browse</span>
          </label>
        </div>

        {/* PDF List */}
        {pdfs.length > 0 && (
          <div className="pdf-list">
            <div className="list-header">
              <h2>Selected Files ({pdfs.length})</h2>
              <button className="clear-btn" onClick={() => setPdfs([])}>
                Clear All
              </button>
            </div>
            
            <div className="pdf-items">
              {pdfs.map((pdf, index) => (
                <div key={pdf.id} className="pdf-item">
                  <div className="pdf-order">
                    <button 
                      onClick={() => movePdf(index, index - 1)}
                      disabled={index === 0}
                    >
                      ↑
                    </button>
                    <span>{index + 1}</span>
                    <button 
                      onClick={() => movePdf(index, index + 1)}
                      disabled={index === pdfs.length - 1}
                    >
                      ↓
                    </button>
                  </div>
                  <div className="pdf-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                      <polyline points="14 2 14 8 20 8"/>
                    </svg>
                  </div>
                  <div className="pdf-info">
                    <span className="pdf-name">{pdf.name}</span>
                    <span className="pdf-size">{pdf.size} MB</span>
                  </div>
                  <button 
                    className="remove-btn"
                    onClick={() => removePdf(pdf.id)}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>

            {/* Merge Button */}
            <button 
              className={`merge-btn ${pdfs.length < 2 ? 'disabled' : ''}`}
              onClick={handleMerge}
              disabled={pdfs.length < 2 || isMerging}
            >
              {isMerging ? (
                <>
                  <span className="spinner"></span>
                  {mergeProgress || 'Merging...'}
                </>
              ) : (
                <>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="6" height="8" rx="1"/>
                    <rect x="9" y="3" width="6" height="8" rx="1"/>
                    <rect x="15" y="3" width="6" height="8" rx="1"/>
                    <path d="M6 14v4a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-4"/>
                  </svg>
                  Merge PDFs
                </>
              )}
            </button>

            {/* Download Button */}
            {mergedPdfUrl && (
              <button className="download-btn" onClick={downloadMergedPdf}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="7 10 12 15 17 10"/>
                  <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
                Download Merged PDF
              </button>
            )}
          </div>
        )}

        {/* Empty State */}
        {pdfs.length === 0 && (
          <div className="empty-state">
            <div className="features">
              <div className="feature">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/>
                    <polyline points="13 2 13 9 20 9"/>
                  </svg>
                </div>
                <h3>Easy Upload</h3>
                <p>Drag and drop or click to add PDF files</p>
              </div>
              <div className="feature">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <polyline points="17 1 21 5 17 9"/>
                    <path d="M3 11V9a4 4 0 0 1 4-4h14"/>
                    <polyline points="7 23 3 19 7 15"/>
                    <path d="M21 13v2a4 4 0 0 1-4 4H3"/>
                  </svg>
                </div>
                <h3>Reorder Files</h3>
                <p>Arrange the order of your PDFs easily</p>
              </div>
              <div className="feature">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                </div>
                <h3>Secure & Private</h3>
                <p>Your files are processed locally and securely</p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 PDF Merger. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
