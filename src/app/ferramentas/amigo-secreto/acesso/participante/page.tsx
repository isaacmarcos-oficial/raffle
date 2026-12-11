"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { getQuickToolBySlug } from "@/lib/quick-tools"
import { useDrawAnimation } from "@/components/tools/use-draw-animation"
import { DrawToolLayout } from "@/components/tools/draw-tool-layout"

export default function CreatorAccessPage() {
  const [code, setCode] = useState("")
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (code.trim()) {
      router.push(`/ferramentas/amigo-secreto/acesso/participante/${code.trim().toUpperCase()}`)
    }
  }

  const tool = getQuickToolBySlug("amigo-secreto");
  const { animating } = useDrawAnimation();

  if (!tool) {
    return <div>Ferramenta não encontrada.</div>;
  }

  return (
    <DrawToolLayout
      tool={tool}
      result={null}
      resultHeading="Resultado do lançamento"
      animating={animating}
      animationMessage="A moeda está no ar…"
    >
      <Card>
        <CardHeader>
          <CardTitle>Insira seu código</CardTitle>
          <CardDescription>Use o código de 8 caracteres que você recebeu do criador do evento.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="code">Código do Criador</Label>
              <Input
                id="code"
                placeholder="ABCD1234"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                maxLength={8}
                className="text-lg tracking-wider font-mono text-center"
                autoFocus
              />
            </div>
            <Button variant="forest" type="submit" className="w-full cursor-pointer" size="lg" disabled={code.length !== 8}>
              Ver meu amigo secreto
            </Button>
          </form>
        </CardContent>
      </Card>
    </DrawToolLayout>
  )
}