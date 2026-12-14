import { io } from 'socket.io-client'

export const SOCKET_URL = 'http://localhost:3001'
export const CLIENT_ID = crypto.randomUUID()

// Sunucu hazır olduğunda bağlantı App içindeki useEffect ile açılır.
export const socket = io(SOCKET_URL, { autoConnect: false })
