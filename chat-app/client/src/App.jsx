import { useEffect, useState } from 'react'
import ChatScreen from './components/ChatScreen'
import WelcomeScreen from './components/WelcomeScreen'
import { randomNickname } from './data/nicknames'
import { socket } from './socket'

function App() {
  const [screen, setScreen] = useState('welcome')
  const [nickname, setNickname] = useState(() => randomNickname())
  const [connected, setConnected] = useState(socket.connected)

  useEffect(() => {
    function onConnect() {
      setConnected(true)
    }

    function onDisconnect() {
      setConnected(false)
    }

    socket.on('connect', onConnect)
    socket.on('disconnect', onDisconnect)
    socket.connect()

    return () => {
      socket.off('connect', onConnect)
      socket.off('disconnect', onDisconnect)
      socket.disconnect()
    }
  }, [])

  if (screen === 'welcome') {
    return (
      <WelcomeScreen
        nickname={nickname}
        connected={connected}
        onReroll={() => setNickname((current) => randomNickname(current))}
        onStart={() => setScreen('chat')}
      />
    )
  }

  return <ChatScreen nickname={nickname} connected={connected} onBack={() => setScreen('welcome')} />
}

export default App
