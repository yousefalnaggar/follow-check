"use client"

import { useCallback, useState } from "react"
import { Upload, CheckCircle2, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

interface UploadBoxProps {
  label: string
  hint: string
  accepted: string
  expectedName: string // e.g. "followers_1" or "following"
  onFile: (file: File) => void
  file: File | null
}

export function UploadBox({ label, hint, accepted, expectedName, onFile, file }: UploadBoxProps) {
  const [dragging, setDragging] = useState(false)
  const [wrongFile, setWrongFile] = useState(false)

  const validate = useCallback(
    (f: File) => {
      const baseName = f.name.replace(/\.json$/i, "")
      if (baseName !== expectedName) {
        setWrongFile(true)
        return
      }
      setWrongFile(false)
      onFile(f)
    },
    [expectedName, onFile]
  )

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setDragging(false)
      const dropped = e.dataTransfer.files[0]
      if (dropped) validate(dropped)
    },
    [validate]
  )

  return (
    <label
      className={cn(
        "flex flex-col items-center gap-3 p-8 rounded-xl border-2 border-dashed cursor-pointer transition-all text-center select-none",
        wrongFile
          ? "border-destructive bg-destructive/10"
          : file
          ? "border-green-500 bg-green-500/10"
          : dragging
          ? "border-primary bg-primary/10"
          : "border-border hover:border-primary hover:bg-primary/5"
      )}
      onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
    >
      <input
        type="file"
        accept={accepted}
        className="sr-only"
        onChange={(e) => e.target.files?.[0] && validate(e.target.files[0])}
      />
      <div className={cn(wrongFile ? "text-destructive" : file ? "text-green-500" : "text-primary")}>
        {file ? <CheckCircle2 size={28} /> : wrongFile ? <AlertCircle size={28} /> : <Upload size={28} />}
      </div>
      <div className="font-semibold text-sm text-foreground">{label}</div>
      {wrongFile ? (
        <div className="text-xs text-destructive font-medium">
          Wrong file — expected <strong>{expectedName}.json</strong>
        </div>
      ) : file ? (
        <div className="text-xs text-green-500 break-all font-medium">{file.name}</div>
      ) : (
        <div className="text-xs text-muted-foreground leading-relaxed">{hint}</div>
      )}
    </label>
  )
}
