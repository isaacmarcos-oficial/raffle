"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { addParticipant, performDraw, addRestriction, removeRestriction } from "@/lib/amicus/actions/draw-actions"
import { Copy, Check, Users, Calendar, MapPin, DollarSign, Sparkles, Loader2, Ban, X, Share2 } from "lucide-react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type Draw = {
  id: string
  creator_code: string
  title: string
  description: string | null
  budget: number | null
  exchange_date: string | null
  location: string | null
  status: string
}

type Participant = {
  id: string
  name: string
  email: string | null
  access_code: string
}

type Restriction = {
  id: string
  participant1_id: string
  participant2_id: string
  participant1: Participant
  participant2: Participant
}

export function CreatorDashboard({
  draw,
  initialParticipants,
  initialRestrictions,
}: {
  draw: Draw
  initialParticipants: Participant[]
  initialRestrictions: Restriction[]
}) {
  const router = useRouter()
  const [participants, setParticipants] = useState(initialParticipants)
  const [restrictions, setRestrictions] = useState(initialRestrictions)
  const [isAddingParticipant, setIsAddingParticipant] = useState(false)
  const [isPerformingDraw, setIsPerformingDraw] = useState(false)
  const [isAddingRestriction, setIsAddingRestriction] = useState(false)
  const [newParticipantCode, setNewParticipantCode] = useState<string | null>(null)
  const [copiedCode, setCopiedCode] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [selectedParticipant1, setSelectedParticipant1] = useState<string | null>(null)
  const [selectedParticipant2, setSelectedParticipant2] = useState<string | null>(null)
  const [drawPerformed, setDrawPerformed] = useState(draw.status === "active")

  useEffect(() => {
    setDrawPerformed(draw.status === "active")
  }, [draw.status])

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text)
    setCopiedCode(id)
    setTimeout(() => setCopiedCode(null), 2000)
  }

  const copyParticipantLink = (accessCode: string, id: string) => {
    const url = `${window.location.origin}/participant/${accessCode}`
    navigator.clipboard.writeText(url)
    setCopiedCode(id)
    setTimeout(() => setCopiedCode(null), 2000)
  }

  const handleAddParticipant = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsAddingParticipant(true)
    setError(null)

    const formData = new FormData(e.currentTarget)
    const name = formData.get("name") as string
    const email = formData.get("email") as string

    const result = await addParticipant(draw.id, name, email)

    if (result.error) {
      setError(result.error)
    } else if (result.data && result.accessCode) {
      setParticipants([...participants, result.data])
      setNewParticipantCode(result.accessCode)
        ; (e.target as HTMLFormElement).reset()
    }

    setIsAddingParticipant(false)
  }

  const handlePerformDraw = async () => {
    if (participants.length < 2) {
      setError("São necessárias pelo menos 2 pessoas para realizar o sorteio.")
      return
    }

    setIsPerformingDraw(true)
    setError(null)

    const result = await performDraw(draw.id)

    if (result.error) {
      setError(result.error)
    } else {
      setDrawPerformed(true)
    }

    setIsPerformingDraw(false)
  }

  const handleAddRestriction = async () => {
    if (!selectedParticipant1 || !selectedParticipant2) {
      setError("Selecione as duas pessoas para criar a restrição.")
      return
    }

    if (selectedParticipant1 === selectedParticipant2) {
      setError("Uma pessoa não pode ser impedida de tirar a si mesma.")
      return
    }

    setIsAddingRestriction(true)
    setError(null)

    const result = await addRestriction(draw.id, selectedParticipant1, selectedParticipant2)

    if (result.error) {
      setError(result.error)
    } else if (result.data) {
      const p1 = participants.find((p) => p.id === selectedParticipant1)
      const p2 = participants.find((p) => p.id === selectedParticipant2)
      if (p1 && p2) {
        const newRestriction = {
          ...result.data,
          participant1: p1,
          participant2: p2,
        }
        setRestrictions([...restrictions, newRestriction])
      }
      setSelectedParticipant1("")
      setSelectedParticipant2("")
      setDrawPerformed(false)
      router.refresh()
    }

    setIsAddingRestriction(false)
  }

  const handleRemoveRestriction = async (restrictionId: string) => {
    const result = await removeRestriction(restrictionId, draw.id)

    if (!result.error) {
      setRestrictions(restrictions.filter((r) => r.id !== restrictionId))
      setDrawPerformed(false)
      router.refresh()
    }
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-8">
        <Link href="/">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2 cursor-pointer" />
            Início
          </Button>
        </Link>

        <div className="max-w-5xl mx-auto space-y-6">
          <Card className="border-2">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-3xl mb-2">{draw.title}</CardTitle>
                  {draw.description && <CardDescription className="text-base">{draw.description}</CardDescription>}
                </div>
                <div
                  className={`px-3 py-1 rounded-full text-sm font-medium ${draw.status === "active" ? "bg-accent/20 text-accent" : "bg-muted text-muted-foreground"
                    }`}
                >
                  {draw.status === "active" ? "Ativo" : "Inativo"}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                {draw.budget && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <DollarSign className="w-4 h-4" />
                    <span>Valor: {new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(Number(draw.budget))}</span>
                  </div>
                )}
                {draw.exchange_date && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(draw.exchange_date).toLocaleDateString("pt-BR", { timeZone: "UTC" })}</span>
                  </div>
                )}
                {draw.location && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>{draw.location}</span>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2 p-4 bg-muted rounded-lg">
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground mb-1">Seu código de criador</p>
                  <p className="font-mono text-lg font-bold">{draw.creator_code}</p>
                </div>
                <Button variant="outline" size="sm" className="cursor-pointer" onClick={() => copyToClipboard(draw.creator_code, "creator")}>
                  {copiedCode === "creator" ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Adicionar participante
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddParticipant} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nome *</Label>
                    <Input id="name" name="name" placeholder="Maria Silva" required disabled={draw.status === "active"} />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email (opcional)</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="maria@exemplo.com"
                      disabled={draw.status === "active"}
                    />
                  </div>

                  {error && <p className="text-sm text-destructive">{error}</p>}

                  <Button type="submit" className="w-full cursor-pointer" disabled={isAddingParticipant || draw.status === "active"}>
                    {isAddingParticipant ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Adicionando...
                      </>
                    ) : (
                      "Adicionar participante"
                    )}
                  </Button>
                </form>

                {newParticipantCode && (
                  <div className="mt-4 p-4 bg-accent/10 border border-accent/20 rounded-lg">
                    <p className="text-sm font-medium mb-2">Código de acesso criado:</p>
                    <div className="flex items-center gap-2 mb-2">
                      <code className="flex-1 font-mono font-bold text-accent">{newParticipantCode}</code>
                      <Button variant="ghost" size="sm" className="cursor-pointer" onClick={() => copyToClipboard(newParticipantCode, "new")}>
                        {copiedCode === "new" ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </Button>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full bg-transparent cursor-pointer"
                      onClick={() => copyParticipantLink(newParticipantCode, "new-link")}
                    >
                      {copiedCode === "new-link" ? (
                        <>
                          <Check className="w-4 h-4 mr-2" />
                          Link copiado!
                        </>
                      ) : (
                        <>
                          <Share2 className="w-4 h-4 mr-2" />
                          Copiar link do participante
                        </>
                      )}
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Participantes ({participants.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                {participants.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">
                    Ainda não há participantes. Adicione pelo menos 2 para realizar o sorteio.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {participants.map((participant) => (
                      <div key={participant.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                        <div className="flex-1">
                          <p className="font-medium">{participant.name}</p>
                          {participant.email && <p className="text-sm text-muted-foreground">{participant.email}</p>}
                        </div>
                        <div className="flex items-center gap-2">
                          <code className="text-xs font-mono bg-background px-2 py-1 rounded">
                            {participant.access_code}
                          </code>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => copyParticipantLink(participant.access_code, `link-${participant.id}`)}
                            className="cursor-pointer"
                            title="Copiar link do participante"
                          >
                            {copiedCode === `link-${participant.id}` ? (
                              <Check className="w-4 h-4" />
                            ) : (
                              <Share2 className="w-4 h-4" />
                            )}
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Ban className="w-5 h-5" />
                Restrições
              </CardTitle>
              <CardDescription>
                Impedir que pessoa específica tire outra (restrição bilateral). Alterar uma regra após o sorteio apaga as atribuições anteriores e exige novo sorteio.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {participants.length >= 2 && (
                <div className="flex gap-2">
                  <Select value={selectedParticipant1} onValueChange={setSelectedParticipant1}>
                    <SelectTrigger className="flex-1">
                      <SelectValue placeholder="Selecione a pessoa 1" />
                    </SelectTrigger>
                    <SelectContent>
                      {participants.map((p) => (
                        <SelectItem key={p.id} value={p.id}>
                          {p.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={selectedParticipant2} onValueChange={setSelectedParticipant2}>
                    <SelectTrigger className="flex-1">
                      <SelectValue placeholder="Selecione a pessoa 2" />
                    </SelectTrigger>
                    <SelectContent>
                      {participants.map((p) => (
                        <SelectItem key={p.id} value={p.id}>
                          {p.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Button onClick={handleAddRestriction} disabled={isAddingRestriction}>
                    {isAddingRestriction ? <Loader2 className="w-4 h-4 animate-spin" /> : <Ban className="w-4 h-4" />}
                  </Button>
                </div>
              )}

              {restrictions.length === 0 ? (
                <p className="text-muted-foreground text-center py-4">
                  Sem restrições. Potencialmente, qualquer pessoa pode tirar outra.
                </p>
              ) : (
                <div className="space-y-2">
                  {restrictions.map((restriction) => (
                    <div key={restriction.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div className="flex-1">
                        <p className="text-sm">
                          <span className="font-medium">{restriction.participant1.name}</span>
                          {" ↔ "}
                          <span className="font-medium">{restriction.participant2.name}</span>
                        </p>
                        <p className="text-xs text-muted-foreground">Não podem tirar o outro</p>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => handleRemoveRestriction(restriction.id)}>
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="border-2 border-accent/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-accent" />
                {drawPerformed ? "Sortear novamente" : "Pronto para realizar um sorteio?"}
              </CardTitle>
              <CardDescription>
                {drawPerformed
                  ? "Clique para realizar novo sorteio. Isso substituirá o sorteio anterior pelo novo."
                  : "Após o sorteio, as atribuições serão criadas e os participantes poderão ver quem tirou."}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                onClick={handlePerformDraw}
                disabled={participants.length < 2 || isPerformingDraw}
                className="w-full"
                size="lg"
              >
                {isPerformingDraw ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    {drawPerformed ? "Sortear novamente..." : "Realizando o sorteio..."}
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    {drawPerformed ? "Realizar novo sorteio" : "Realizar o sorteio"}
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}