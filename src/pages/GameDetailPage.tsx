import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useI18n } from '../Language'
import { diffLines } from '../lib/diff'
import { applyBeginnerTheme, clearGameCopy, downloadHtml, readGameCopy, writeGameCopy } from '../lib/games'
import { tx } from '../lib/i18n'
import { Seo } from '../lib/seo'
import { NotFoundPage } from './NotFoundPage'

type Mode = 'play' | 'customise' | 'code' | 'editor'

export function GameDetailPage() {
  const { slug } = useParams()
  const { lang, content } = useI18n()
  const game = content.games.items.find((item) => item.slug === slug)
  const g = content.games
  const [original, setOriginal] = useState('')
  const [copy, setCopy] = useState('')
  const [mode, setMode] = useState<Mode>('play')
  const [error, setError] = useState<string | null>(null)
  const [colours, setColours] = useState({ avatar: '#7dd3fc', theme: '#3b82f6', background: '#050914' })

  useEffect(() => {
    if (!game) return
    let cancelled = false
    fetch(game.originalPath)
      .then((res) => {
        if (!res.ok) throw new Error('Game file missing')
        return res.text()
      })
      .then((html) => {
        if (cancelled) return
        setOriginal(html)
        setCopy(readGameCopy(game.slug) ?? html)
      })
      .catch((err: Error) => {
        if (!cancelled) setError(err.message)
      })
    return () => {
      cancelled = true
    }
  }, [game])

  const previewDoc = mode === 'play' ? original : copy
  const previewUrl = useMemo(() => {
    if (!previewDoc) return ''
    return URL.createObjectURL(new Blob([previewDoc], { type: 'text/html' }))
  }, [previewDoc])

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  if (!game) return <NotFoundPage />

  const persist = (next: string) => {
    setCopy(next)
    writeGameCopy(game.slug, next)
  }

  return (
    <div className="page wrap">
      <Seo title={game.title} description={game.description} path={`/games/${game.slug}`} />
      <p>
        <Link to="/games">{tx(g.kicker, lang)}</Link>
      </p>
      <header className="page-head">
        <h1>{tx(game.title, lang)}</h1>
        <p>{tx(game.description, lang)}</p>
        <p className="meta">
          {tx(g.author, lang)}: {game.author}
        </p>
      </header>
      {error && <p className="pending-note">{error}</p>}
      <div className="hi-actions" style={{ marginBottom: 16 }}>
        <button type="button" className="btn" onClick={() => setMode('play')}>
          {tx(g.play, lang)}
        </button>
        <button type="button" className="btn btn--ghost" onClick={() => setMode('customise')}>
          {tx(g.customise, lang)}
        </button>
        <button type="button" className="btn btn--ghost" onClick={() => setMode('code')}>
          {tx(g.exploreCode, lang)}
        </button>
        <button type="button" className="btn btn--ghost" onClick={() => setMode('editor')}>
          {tx(g.editor, lang)}
        </button>
        <button type="button" className="btn btn--ghost" onClick={() => downloadHtml(`${game.slug}.html`, copy || original)}>
          {tx(g.download, lang)}
        </button>
        <button
          type="button"
          className="btn btn--ghost"
          onClick={() => {
            clearGameCopy(game.slug)
            setCopy(original)
          }}
        >
          {tx(g.reset, lang)}
        </button>
      </div>
      {mode === 'customise' && (
        <div className="customise-row">
          <label>
            {tx(g.avatar, lang)}
            <input
              type="color"
              value={colours.avatar}
              onChange={(e) => setColours((c) => ({ ...c, avatar: e.target.value }))}
            />
          </label>
          <label>
            {tx(g.theme, lang)}
            <input
              type="color"
              value={colours.theme}
              onChange={(e) => setColours((c) => ({ ...c, theme: e.target.value }))}
            />
          </label>
          <label>
            {tx(g.background, lang)}
            <input
              type="color"
              value={colours.background}
              onChange={(e) => setColours((c) => ({ ...c, background: e.target.value }))}
            />
          </label>
          <button type="button" className="btn" onClick={() => persist(applyBeginnerTheme(copy || original, colours))}>
            {tx(g.customise, lang)}
          </button>
        </div>
      )}
      <div className="game-layout">
        <iframe
          className="game-frame"
          title={tx(g.preview, lang)}
          sandbox="allow-scripts"
          src={previewUrl || undefined}
          referrerPolicy="no-referrer"
        />
        <div>
          {(mode === 'code' || mode === 'editor') && (
            <>
              <h2>{mode === 'code' ? tx(g.original, lang) : tx(g.modified, lang)}</h2>
              <textarea
                className="editor"
                readOnly={mode === 'code'}
                value={mode === 'code' ? original : copy}
                onChange={(e) => persist(e.target.value)}
                spellCheck={false}
              />
            </>
          )}
          {mode === 'editor' && (
            <>
              <h2>{tx(g.diff, lang)}</h2>
              <div className="diff" aria-label={tx(g.diff, lang)}>
                {diffLines(original, copy).map((line, i) => (
                  <div key={`${line.type}-${i}`} className={line.type === 'same' ? undefined : line.type}>
                    {line.type === 'added' ? '+ ' : line.type === 'removed' ? '- ' : '  '}
                    {line.text}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
