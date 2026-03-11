"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MessageSquare, Plus, Loader2, Send } from "lucide-react"

interface Post {
  id: string
  title: string
  content: string
  created_at: string
  country_code: string
}

interface CountryPostsProps {
  countryCode: string
  isOwner: boolean
  countryName: string
}

export function CountryPosts({ countryCode, isOwner, countryName }: CountryPostsProps) {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    fetchPosts()
  }, [countryCode])

  async function fetchPosts() {
    try {
      const res = await fetch(`/api/posts?countryCode=${countryCode}`)
      const data = await res.json()
      setPosts(data.posts || [])
    } catch {
      console.error("Erro ao buscar postagens")
    } finally {
      setLoading(false)
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    setSubmitting(true)

    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content, countryCode }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || "Erro ao criar postagem")
        return
      }

      setPosts([data.post, ...posts])
      setTitle("")
      setContent("")
      setShowForm(false)
    } catch {
      setError("Erro ao conectar com o servidor")
    } finally {
      setSubmitting(false)
    }
  }

  function formatDate(dateString: string) {
    return new Date(dateString).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 font-serif text-xl text-card-foreground">
            <MessageSquare className="h-5 w-5 text-primary" />
            Postagens de {countryName}
          </CardTitle>
          {isOwner && (
            <button
              onClick={() => setShowForm(!showForm)}
              className="flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Plus className="h-4 w-4" />
              Nova Postagem
            </button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {/* Formulário de nova postagem */}
        {isOwner && showForm && (
          <form onSubmit={handleSubmit} className="mb-6 space-y-4 rounded-lg border border-border bg-muted/50 p-4">
            <div>
              <label htmlFor="post-title" className="mb-2 block text-sm font-medium">
                Título
              </label>
              <input
                id="post-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-md border bg-background px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Digite o título da postagem"
                required
              />
            </div>
            <div>
              <label htmlFor="post-content" className="mb-2 block text-sm font-medium">
                Conteúdo
              </label>
              <textarea
                id="post-content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="min-h-[120px] w-full rounded-md border bg-background px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Digite o conteúdo da postagem"
                required
              />
            </div>
            {error && (
              <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                {error}
              </div>
            )}
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-md border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Publicando...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Publicar
                  </>
                )}
              </button>
            </div>
          </form>
        )}

        {/* Lista de postagens */}
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
          </div>
        ) : posts.length === 0 ? (
          <div className="py-8 text-center text-muted-foreground">
            <MessageSquare className="mx-auto mb-2 h-12 w-12 opacity-50" />
            <p>Nenhuma postagem ainda.</p>
            {isOwner && (
              <p className="mt-1 text-sm">Clique em "Nova Postagem" para criar a primeira!</p>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {posts.map((post) => (
              <article
                key={post.id}
                className="rounded-lg border border-border bg-background p-4"
              >
                <h3 className="mb-2 font-semibold text-card-foreground">{post.title}</h3>
                <p className="whitespace-pre-wrap text-muted-foreground">{post.content}</p>
                <p className="mt-3 text-xs text-muted-foreground">
                  Publicado em {formatDate(post.created_at)}
                </p>
              </article>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
