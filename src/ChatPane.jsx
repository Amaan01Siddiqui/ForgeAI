import { useEffect, useRef, useState } from 'react'

const TOKEN_URL =
  'https://default7cf48d453ddb4389a9c1c115526eb5.2e.environment.api.powerplatform.com/powervirtualagents/botsbyschema/cre46_ForgeAI/directline/token?api-version=2022-03-01-preview'
const WEBCHAT_SRC = 'https://cdn.botframework.com/botframework-webchat/latest/webchat.js'

const STARTERS = [
  'Build me a 4-day dumbbell plan',
  "I'm a beginner, where do I start?",
  'How do I lose fat without losing muscle?',
]

const styleOptions = {
  rootHeight: '100%',
  rootWidth: '100%',
  backgroundColor: '#141412',
  primaryFont: "Inter, system-ui, sans-serif",
  fontSizeSmall: '85%',
  hideUploadButton: true,
  botAvatarInitials: 'F',
  userAvatarInitials: 'ME',
  avatarBorderRadius: '50%',
  avatarSize: 36,
  botAvatarBackgroundColor: '#ff7a1a',
  userAvatarBackgroundColor: '#3a3a35',
  bubbleBackground: '#242421',
  bubbleBorderColor: '#2f2f2a',
  bubbleBorderRadius: 16,
  bubbleTextColor: '#f4f1ea',
  bubbleFromUserBackground: '#ff7a1a',
  bubbleFromUserBorderColor: '#ff7a1a',
  bubbleFromUserBorderRadius: 16,
  bubbleFromUserTextColor: '#1a0d00',
  bubbleMinHeight: 40,
  bubbleMaxWidth: 520,
  paddingRegular: 14,
  timestampColor: '#8a877c',
  sendBoxBackground: '#1a1a17',
  sendBoxTextColor: '#f4f1ea',
  sendBoxBorderTop: 'solid 1px #2a2a26',
  sendBoxPlaceholderColor: '#8a877c',
  sendBoxButtonColor: '#ff7a1a',
  sendBoxButtonColorOnHover: '#ffb347',
  sendBoxHeight: 56,
  suggestedActionBackground: 'transparent',
  suggestedActionBorderColor: '#ff7a1a',
  suggestedActionTextColor: '#ffb347',
  suggestedActionBorderRadius: 999,
  suggestedActionBorderWidth: 1,
  scrollToEndButtonBackgroundColor: '#ff7a1a',
  scrollToEndButtonBorderColor: '#ff7a1a',
  scrollToEndButtonBehavior: 'any',
  typingAnimationBackgroundImage: undefined,
  hideScrollToEndButton: false,
}

function loadWebChat() {
  if (window.WebChat) return Promise.resolve(window.WebChat)
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${WEBCHAT_SRC}"]`)
    const s = existing || document.createElement('script')
    s.addEventListener('load', () => resolve(window.WebChat))
    s.addEventListener('error', () => reject(new Error('Failed to load Web Chat')))
    if (!existing) {
      s.src = WEBCHAT_SRC
      document.head.appendChild(s)
    }
  })
}

export default function ChatPane() {
  const hostRef = useRef(null)
  const storeRef = useRef(null)
  const [status, setStatus] = useState('loading')
  const [started, setStarted] = useState(false)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const [WebChat, res] = await Promise.all([loadWebChat(), fetch(TOKEN_URL)])
        if (!res.ok) throw new Error('Token request failed')
        const { token } = await res.json()
        if (cancelled) return

        const directLine = WebChat.createDirectLine({ token })
        const store = WebChat.createStore({}, ({ dispatch }) => (next) => (action) => {
          if (action.type === 'DIRECT_LINE/CONNECT_FULFILLED') {
            dispatch({
              type: 'WEB_CHAT/SEND_EVENT',
              payload: { name: 'startConversation', type: 'event', value: { text: 'hello' } },
            })
          }
          if (action.type === 'WEB_CHAT/SEND_MESSAGE' || action.type === 'DIRECT_LINE/POST_ACTIVITY') {
            setStarted(true)
          }
          return next(action)
        })
        storeRef.current = store

        WebChat.renderWebChat(
          { directLine, store, styleOptions, locale: 'en-US' },
          hostRef.current,
        )
        setStatus('ready')
      } catch (e) {
        console.error(e)
        if (!cancelled) setStatus('error')
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  const sendStarter = (text) => {
    storeRef.current?.dispatch({ type: 'WEB_CHAT/SEND_MESSAGE', payload: { text } })
    setStarted(true)
  }

  return (
    <div className="chat-shell">
      {status === 'loading' && <div className="chat-status">Warming up ForgeAI…</div>}
      {status === 'error' && (
        <div className="chat-status">Couldn't connect to ForgeAI. Please refresh and try again.</div>
      )}
      <div className="webchat-host" ref={hostRef} />
      {status === 'ready' && !started && (
        <div className="starters">
          {STARTERS.map((s) => (
            <button key={s} onClick={() => sendStarter(s)}>{s}</button>
          ))}
        </div>
      )}
    </div>
  )
}
