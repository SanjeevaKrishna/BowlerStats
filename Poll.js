import { useState, useEffect } from 'react'

export default function Poll({ poll, matchId }) {
  const [selected, setSelected] = useState(null)
  const [votes, setVotes] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const storageKey = `poll_${matchId}`

  useEffect(() => {
    // Load saved votes from localStorage
    try {
      const saved = localStorage.getItem(storageKey)
      if (saved) {
        const data = JSON.parse(saved)
        setVotes(data.votes || {})
        setSelected(data.selected || null)
        setSubmitted(true)
      }
    } catch (e) {}
  }, [storageKey])

  const handleVote = (option) => {
    if (submitted) return
    setSelected(option)
  }

  const handleSubmit = () => {
    if (!selected || submitted) return
    const newVotes = { ...votes, [selected]: (votes[selected] || 0) + 1 }
    setVotes(newVotes)
    setSubmitted(true)
    try {
      localStorage.setItem(storageKey, JSON.stringify({ votes: newVotes, selected }))
    } catch (e) {}
  }

  const totalVotes = Object.values(votes).reduce((a, b) => a + b, 0)

  const getPercent = (option) => {
    if (totalVotes === 0) return 0
    return Math.round(((votes[option] || 0) / totalVotes) * 100)
  }

  if (!poll) return null

  return (
    <div className="poll-card">
      <div className="poll-question">🏏 {poll.question}</div>

      <div className="poll-options">
        {poll.options.map((option) => (
          <button
            key={option}
            className={`poll-option ${selected === option ? 'selected' : ''}`}
            onClick={() => handleVote(option)}
            disabled={submitted}
          >
            <span>{option}</span>
            {submitted && (
              <span style={{ fontSize: '0.85rem', opacity: 0.8 }}>{getPercent(option)}%</span>
            )}
            {submitted && (
              <div
                className="poll-bar"
                style={{ width: `${getPercent(option)}%` }}
              />
            )}
          </button>
        ))}
      </div>

      {!submitted ? (
        <button
          onClick={handleSubmit}
          disabled={!selected}
          style={{
            marginTop: 16,
            padding: '10px 28px',
            background: selected ? '#f59e0b' : '#374151',
            color: selected ? '#000' : '#6b7280',
            border: 'none',
            borderRadius: 8,
            fontWeight: 700,
            fontSize: '0.95rem',
            cursor: selected ? 'pointer' : 'not-allowed',
            fontFamily: 'Barlow Condensed, sans-serif',
            letterSpacing: '0.5px'
          }}
        >
          SUBMIT VOTE
        </button>
      ) : (
        <p style={{ marginTop: 12, color: '#9ca3af', fontSize: '0.85rem' }}>
          ✅ Thanks for voting! Total votes: {totalVotes}
        </p>
      )}
    </div>
  )
}
