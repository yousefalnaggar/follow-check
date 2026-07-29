"use client"

import { useCallback, useState } from "react"
import { Upload, CheckCircle2 } from "lucide-react"
import { cn } from "@/lib/utils"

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
      className={cn(
        "flex flex-col items-center gap-3 p-8 rounded-xl border-2 border-dashed cursor-pointer transition-colors text-center",
        dragging && "border-primary bg-primary/5",
        file
          ? "border-green-500 bg-green-50 dark:bg-green-950/20"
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
        onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])}
      />
      <div className={cn("text-muted-foreground", file && "text-green-600 dark:text-green-400")}>
        {file ? <CheckCircle2 size={28} /> : <Upload size={28} />}
      </div>
      <div className="font-semibold text-sm text-foreground">{label}</div>
      {file ? (
        <div className="text-xs text-green-600 dark:text-green-400 break-all">{file.name}</div>
      ) : (
        <div className="text-xs text-muted-foreground leading-relaxed">{hint}</div>
      )}
    </label>
  )
}
