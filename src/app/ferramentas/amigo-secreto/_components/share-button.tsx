"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Share2, Check } from "lucide-react"

export function ShareButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false)

  const handleShare = () => {
    const url = `${window.location.origin}/participant/${code}`
    navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Button variant="lime" size="sm" onClick={handleShare}>
      {copied ? (
        <>
          <Check className="w-4 h-4 mr-2" />
          Link copiado!
        </>
      ) : (
        <>
          <Share2 className="w-4 h-4 mr-2" />
          Compartilhar
        </>
      )}
    </Button>
  )
}