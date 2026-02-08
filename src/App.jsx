import { useState, useRef, useEffect } from 'react'
import './App.css'

const playMeowSound = () => {
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)()
    const osc = audioContext.createOscillator()
    const gain = audioContext.createGain()
    osc.connect(gain)
    gain.connect(audioContext.destination)
    osc.frequency.setValueAtTime(600, audioContext.currentTime)
    osc.frequency.exponentialRampToValueAtTime(900, audioContext.currentTime + 0.08)
    osc.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.15)
    osc.type = 'sine'
    gain.gain.setValueAtTime(0.15, audioContext.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2)
    osc.start(audioContext.currentTime)
    osc.stop(audioContext.currentTime + 0.2)
  } catch (_) {}
}

const CAT_RESPONSES = [
  'Meow! 🐱',
  'Purr purr~',
  'Mrow?',
  'Nyaaa~ ✨',
  '*licks paw*',
  'Meow meow! 🐾',
  '*stretches*',
  'Purr... 😸',
  'Meow! Feed me hooman!',
  '*nuzzles*',
  'Mrrp!',
  '😺',
  'Prrrrr...',
  'Meow~ 💕',
  '*knocks something off table*',
]

const CatMascot = ({ isTyping }) => (
  <div className={`cat-mascot ${isTyping ? 'typing' : ''}`}>
    <svg viewBox="0 0 100 100" className="cat-svg">
      <ellipse cx="50" cy="65" rx="35" ry="25" fill="#ff9a9e" />
      <circle cx="50" cy="45" r="28" fill="#ffb3b6" />
      <ellipse cx="38" cy="42" rx="4" ry="5" fill="#2d1b2e" />
      <ellipse cx="62" cy="42" rx="4" ry="5" fill="#2d1b2e" />
      <polygon points="25,15 30,35 35,20" fill="#ffb3b6" stroke="#ff9a9e" strokeWidth="1" />
      <polygon points="75,15 70,35 65,20" fill="#ffb3b6" stroke="#ff9a9e" strokeWidth="1" />
      <path d="M 42 52 Q 50 58 58 52" stroke="#2d1b2e" strokeWidth="2" fill="none" />
      <circle cx="50" cy="78" r="3" fill="#ffb3b6" />
    </svg>
    {isTyping && (
      <div className="typing-indicator">
        <span></span><span></span><span></span>
      </div>
    )}
  </div>
)

const PawPrint = ({ style }) => (
  <svg viewBox="0 0 24 24" className="paw-print" style={style}>
    <ellipse cx="12" cy="18" rx="4" ry="5" fill="rgba(255,154,158,0.4)" />
    <circle cx="8" cy="10" r="2.5" fill="rgba(255,154,158,0.4)" />
    <circle cx="16" cy="10" r="2.5" fill="rgba(255,154,158,0.4)" />
    <circle cx="6" cy="14" r="2" fill="rgba(255,154,158,0.4)" />
    <circle cx="18" cy="14" r="2" fill="rgba(255,154,158,0.4)" />
  </svg>
)

function App() {
  const [messages, setMessages] = useState([
    { id: 1, text: 'Meow! Welcome to Cat Messaging~ 🐱', sender: 'cat', time: new Date() },
  ])
  const [input, setInput] = useState('')
  const [catTyping, setCatTyping] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const sendMessage = (e) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage = {
      id: Date.now(),
      text: input.trim(),
      sender: 'user',
      time: new Date(),
    }
    setMessages((prev) => [...prev, userMessage])
    setInput('')
    playMeowSound()
    setCatTyping(true)

    // Cat responds after a short delay
    const delay = 800 + Math.random() * 1200
    setTimeout(() => {
      setCatTyping(false)
      const catResponse = CAT_RESPONSES[Math.floor(Math.random() * CAT_RESPONSES.length)]
      playMeowSound()
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          text: catResponse,
          sender: 'cat',
          time: new Date(),
        },
      ])
    }, delay)
  }

  const addQuickMeow = () => {
    const meows = ['Meow!', 'Mrow', 'Nya~', 'Mrrp', 'Purr']
    const meow = meows[Math.floor(Math.random() * meows.length)]
    setInput((prev) => (prev ? `${prev} ${meow}` : meow))
  }

  return (
    <div className="app">
      <div className="bg-visuals">
        {[...Array(12)].map((_, i) => (
          <PawPrint
            key={i}
            style={{
              left: `${10 + (i * 7) % 80}%`,
              top: `${5 + (i * 11) % 85}%`,
              animationDelay: `${i * 0.6}s`,
              width: `${24 + (i % 3) * 8}px`,
              height: `${24 + (i % 3) * 8}px`,
              opacity: 0.25 + (i % 4) * 0.05,
            }}
          />
        ))}
      </div>

      <CatMascot isTyping={catTyping} />

      <header className="header">
        <span className="header-icon">🐱</span>
        <h1>Cat Messaging</h1>
        <span className="header-subtitle">Chat with the kitties!</span>
      </header>

      <div className="chat-container">
        <div className="messages">
          {catTyping && (
            <div className="message cat typing-message">
              <span className="message-avatar">🐱</span>
              <div className="message-bubble typing-bubble">
                <span></span><span></span><span></span>
              </div>
            </div>
          )}
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`message ${msg.sender}`}
            >
              {msg.sender === 'cat' && <span className="message-avatar">🐱</span>}
              <div className="message-bubble">
                <p>{msg.text}</p>
              </div>
              {msg.sender === 'user' && <span className="message-avatar">😺</span>}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <form className="input-area" onSubmit={sendMessage}>
          <button
            type="button"
            className="quick-meow-btn"
            onClick={addQuickMeow}
            title="Add a meow"
          >
            🐾
          </button>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message... meow~"
            className="message-input"
          />
          <button type="submit" className="send-btn">
            Send 🐱
          </button>
        </form>
      </div>
    </div>
  )
}

export default App
