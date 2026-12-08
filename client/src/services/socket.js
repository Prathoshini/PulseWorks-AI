
import { io } from "socket.io-client";

// Connect React to backend
const socket = io(import.meta.env.VITE_SOCKET_URL, {
  withCredentials: true,
  autoConnect: false
});


export default socket;
