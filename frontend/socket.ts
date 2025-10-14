import { io } from "socket.io-client";

// Change this to your backend IP when testing on LAN
const SOCKET_URL = "http://localhost:5000";

export const socket = io(SOCKET_URL, {
    transports: ["websocket"],
});
