"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2 } from "lucide-react"
import { createDraw } from "./draw-actions"

export function CreateDrawForm() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    const formData = new FormData(e.currentTarget)
    const data = {
      title: formData.get("title") as string,
      description: formData.get("description") as string,
      budget: formData.get("budget") ? Number(formData.get("budget")) : undefined,
      exchangeDate: formData.get("exchangeDate") as string,
      location: formData.get("location") as string,
    }

    const result = await createDraw(data)

    if (result.error) {
      setError(result.error)
      setIsLoading(false)
    } else if (result.creatorCode) {
      router.push(`/creator/${result.creatorCode}`)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Detalhes do evento</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">Título do evento *</Label>
            <Input id="title" name="title" placeholder="Amigo Secreto de Natal 2024" required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Descrição</Label>
            <Textarea id="description" name="description" placeholder="Detalhes opcionais sobre o evento..." rows={3} />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="budget">Valor (opcional)</Label>
              <Input id="budget" name="budget" type="number" step="0.01" placeholder="50.00" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="exchangeDate">Data do sorteio</Label>
              <Input id="exchangeDate" name="exchangeDate" type="datetime-local" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="location">Local</Label>
            <Input id="location" name="location" placeholder="Sala de festas do escritório" />
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <Button variant="forest" type="submit" className="w-full cursor-pointer" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Criando...
              </>
            ) : (
              "Crie um amigo secreto"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}