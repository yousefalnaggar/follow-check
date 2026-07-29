"use client"

import { useCallback, useState } from "react"
import { Upload, CheckCircle2 } from "lucide-react"

interface UploadBoxProps {
  label: string
  hint: string
  accepted: string
  onFile: (file: File) => void
  file: File | null
}

export function UploadBox({ label, hint, accepted, onFile, file }: UploadBoxProps) {
  const [dragging, setDragging] = useState(false)

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setDragging(false)
      const dropped = e.dataTransfer.files[0]
      if (dropped) onFile(dropped)
    },
    [onFile]
  )

  return (
    <label
      className={`upload-box ${dragging ? "upload-box--drag" : ""} ${file ? "upload-box--done" : ""}`}
      onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
    >
      <input
        type="file"
        accept={accepted}
        className="sr-only"
        onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])}
      />
      <div className="upload-box__icon">
        {file ? <CheckCircle2 size={28} /> : <Upload size={28} />}
      </div>
      <div className="upload-box__label">{label}</div>
      {file ? (
        <div className="upload-box__filename">{file.name}</div>
      ) : (
        <div className="upload-box__hint">{hint}</div>
      )}
    </label>
  )
}
