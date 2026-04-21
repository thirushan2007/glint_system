import { useCallback, useState } from 'react'

const UploadZone = ({ label, file, onFile, id }) => {
  const [dragging, setDragging] = useState(false)

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault()
      setDragging(false)
      const dropped = e.dataTransfer.files[0]
      if (dropped) onFile(dropped)
    },
    [onFile],
  )

  const handleDragOver = (e) => {
    e.preventDefault()
    setDragging(true)
  }

  const handleChange = (e) => {
    if (e.target.files[0]) onFile(e.target.files[0])
  }

  return (
    <label
      htmlFor={id}
      className={`flex flex-col items-center justify-center gap-3 cursor-pointer rounded-xl border-2 border-dashed p-8 transition-all duration-200 min-h-[180px] select-none
        ${dragging
          ? 'border-brand-400 bg-brand-900/30 scale-[1.02]'
          : file
          ? 'border-emerald-500/60 bg-emerald-900/20'
          : 'border-slate-600 hover:border-brand-500/60 hover:bg-slate-800/40 bg-slate-800/20'
        }`}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={() => setDragging(false)}
    >
      <input
        id={id}
        type="file"
        accept=".txt,text/plain"
        className="sr-only"
        onChange={handleChange}
      />

      {file ? (
        <>
          <span className="text-3xl">✅</span>
          <div className="text-center">
            <p className="text-emerald-400 font-semibold text-sm">{file.name}</p>
            <p className="text-slate-500 text-xs mt-0.5">
              {(file.size / 1024).toFixed(1)} KB
            </p>
          </div>
          <p className="text-xs text-slate-500">Click to replace</p>
        </>
      ) : (
        <>
          <span className="text-4xl">{label === 'File A' ? '📄' : '📋'}</span>
          <div className="text-center">
            <p className="font-semibold text-slate-200 text-sm">{label}</p>
            <p className="text-slate-500 text-xs mt-1">
              Drop a .txt file here, or click to browse
            </p>
          </div>
        </>
      )}
    </label>
  )
}

export default function FileUpload({ fileA, fileB, setFileA, setFileB, onSubmit, loading }) {
  const canCompare = fileA && fileB && !loading

  return (
    <div className="glass-card p-8 space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-slate-100 mb-1">Upload Documents</h2>
        <p className="text-sm text-slate-400">
          Upload two plain-text files to analyse similarity using DAA + OS + ML techniques.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <UploadZone
          id="upload-a"
          label="File A"
          file={fileA}
          onFile={setFileA}
        />
        <UploadZone
          id="upload-b"
          label="File B"
          file={fileB}
          onFile={setFileB}
        />
      </div>

      <div className="flex items-center gap-3 pt-2">
        <button
          id="btn-compare"
          className="btn-primary flex-1 sm:flex-none"
          disabled={!canCompare}
          onClick={onSubmit}
        >
          {loading ? (
            <>
              <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Analysing…
            </>
          ) : (
            <>
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7" />
              </svg>
              Compare Files
            </>
          )}
        </button>

        <button
          id="btn-demo"
          className="btn-ghost"
          disabled={loading}
          onClick={() => {
            const textA = 'Operating systems manage hardware and software resources. The OS acts as an intermediary between users and hardware. Process scheduling ensures CPU utilisation. Memory management handles allocation and deallocation. File systems organise data storage efficiently. I/O management controls device communication. Security mechanisms protect system resources from unauthorised access.'
            const textB = 'OS manages system resources and hardware efficiently. An operating system bridges users and the underlying hardware. CPU scheduling algorithms optimise processor utilisation. Memory allocation and deallocation is handled by the OS. Data storage is organised through file system structures. Device I/O operations are managed carefully. System security protects resources from threats.'
            const fa = new File([textA], 'demo_a.txt', { type: 'text/plain' })
            const fb = new File([textB], 'demo_b.txt', { type: 'text/plain' })
            setFileA(fa)
            setFileB(fb)
            // slight delay to let state update
            setTimeout(() => document.getElementById('btn-compare').click(), 100)
          }}
        >
          ⚡ Load Demo
        </button>
      </div>
    </div>
  )
}
