import { useEffect, useState } from 'react'
import { fetchMessages, updateMessageStatus, deleteMessages, MESSAGE_STATUSES } from '../../services/messagesService.js'

export default function AdminMessages() {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [expandedId, setExpandedId] = useState(null)

  const [selected, setSelected] = useState(() => new Set())
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState('')

  const allSelected = messages.length > 0 && selected.size === messages.length

  const toggle = (id) => setSelected((prev) => {
    const next = new Set(prev)
    if (!next.delete(id)) next.add(id)
    return next
  })

  const toggleAll = () => setSelected(allSelected ? new Set() : new Set(messages.map((m) => m.id)))

  const onDelete = async () => {
    const ids = [...selected]
    const what = allSelected ? `ALL ${ids.length} messages` : `${ids.length} selected message(s)`
    if (!window.confirm(`Permanently delete ${what}? This cannot be undone.`)) return
    setDeleting(true)
    setError('')
    const { deletedIds, error: failure } = await deleteMessages(ids)
    const gone = new Set(deletedIds)
    setMessages((prev) => prev.filter((m) => !gone.has(m.id)))
    setSelected(new Set(ids.filter((id) => !gone.has(id))))
    if (failure || gone.size < ids.length) {
      setError(failure || `Only ${gone.size} of ${ids.length} messages were deleted.`)
    }
    setDeleting(false)
  }

  const load = () => {
    setLoading(true)
    fetchMessages().then(({ data }) => {
      setMessages(data)
      setLoading(false)
    })
  }

  useEffect(() => { load() }, [])

  const onStatusChange = async (id, status) => {
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, status } : m)))
    await updateMessageStatus(id, status)
  }

  return (
    <div className="admin-page">
      <h1>Messages</h1>
      {loading ? (
        <p>Loading…</p>
      ) : messages.length === 0 ? (
        <p>No messages yet.</p>
      ) : (
        <>
        <div className="admin-bulk-bar">
          <label className="admin-check">
            <input type="checkbox" checked={allSelected} onChange={toggleAll} disabled={deleting} />
            Select all ({messages.length})
          </label>
          <button type="button" className="admin-delete-btn" onClick={onDelete} disabled={!selected.size || deleting}>
            {deleting ? 'Deleting…' : `Delete selected (${selected.size})`}
          </button>
        </div>
        {error && <p className="admin-error" role="alert">{error}</p>}
        <div className="admin-message-list">
          {messages.map((m) => (
            <div key={m.id} className="admin-message-card">
              <div
                className="admin-message-summary"
                onClick={() => setExpandedId(expandedId === m.id ? null : m.id)}
              >
                <input
                  type="checkbox"
                  className="admin-message-check"
                  checked={selected.has(m.id)}
                  onClick={(e) => e.stopPropagation()}
                  onChange={() => toggle(m.id)}
                  disabled={deleting}
                  aria-label={`Select message from ${m.name}`}
                />
                <div className="admin-message-who">
                  <strong>{m.name}</strong> — {m.email}
                  <div className="admin-message-meta">
                    {new Date(m.created_at).toLocaleString()}
                    {m.project_type ? ` · ${m.project_type}` : ''}
                  </div>
                </div>
                <select
                  value={m.status}
                  onClick={(e) => e.stopPropagation()}
                  onChange={(e) => onStatusChange(m.id, e.target.value)}
                  className={`admin-status-select admin-status-${m.status.replace(/\s+/g, '-').toLowerCase()}`}
                >
                  {MESSAGE_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              {expandedId === m.id && (
                <div className="admin-message-detail">
                  {m.phone && <p><strong>Phone:</strong> {m.phone}</p>}
                  {m.whatsapp && <p><strong>WhatsApp:</strong> {m.whatsapp}</p>}
                  {m.company && <p><strong>Company:</strong> {m.company}</p>}
                  <p className="admin-message-body">{m.message}</p>
                </div>
              )}
            </div>
          ))}
        </div>
        </>
      )}
    </div>
  )
}
