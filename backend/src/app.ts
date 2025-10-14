import express, { Request, Response } from 'express';
import cors from 'cors';
import http from 'http';
import { Server } from 'socket.io';

const app = express();
app.use(cors());

// Create HTTP server
const server = http.createServer(app);

// Setup Socket.IO
const io = new Server(server, {
    cors: {
        origin: "*", // allow all for now
    },
});

// Store active rooms in memory (for now)
interface GameRoom {
    RoomID: string;
    players: { id: string; name: string }[];
}
const gameRooms: Record<string, GameRoom> = {};

interface CurrRoom {
    RoomID: string;
    players: { id: string; name: string }[];
    questions: string[]
}
const currentGame: Record<string, CurrRoom> = {};


io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    // Create a room
    socket.on("createRoom", ({ roomId }) => {
        //my idea: if dont want to keep a room name, genereate a random room code
        if (roomId === '') {
            roomId = Math.random().toString(36).substring(2, 7).toUpperCase();
        }
        gameRooms[roomId] = {
            RoomID: roomId,
            players: [
                { id: 'TZdS8S979e3zPqQPAAA_', name: 'qqqq' },
                { id: 'P7By2DHO6M5RYgXDAAA9', name: 'www' }
            ]
        };

        socket.join(roomId);
        // socket.emit("roomCreated", { roomId, players: gameRooms[roomId].players });
        console.log(`Room Created, room code:  ${roomId}`);
    });

    // List Players
    socket.on("listPlayers", ({ roomId }) => {
        const room = gameRooms[roomId];
        // console.log('sending player data to frontend: ', room.players)
        // socket.emit("roomCreated", { players: gameRooms[roomId].players });
        io.to(roomId).emit("roomCreated", { players: room.players });
    })

    // Join an existing room
    socket.on("joinRoom", ({ roomId, playerName }) => {
        const room = gameRooms[roomId];
        // console.log(room);
        if (!room) {
            socket.emit("errorMsg", "Room not found");
            return;
        }
        room.players.push({ id: socket.id, name: playerName });
        socket.join(roomId);

        // update everyone in that room
        console.log("updatePlayers :", room.players)
        io.to(roomId).emit("updatePlayers", room.players);

        // alert new player
        const newPlayer = room.players.find(player => player.id === socket.id)
        io.to(roomId).emit("newPlayer", newPlayer);

        console.log(`${playerName} joined room ${roomId}`);
    });

    // Game Start 
    socket.on("startGame", ({ roomId, players }) => {
        currentGame[roomId] = {
            RoomID: roomId,
            players: players,
            questions: ['hello', 'moshi',]
        };
        const room = currentGame[roomId];
        io.to(roomId).emit("ready?", 'go');
    })

    // Start  
    socket.on("begin", ({ roomId }) => {
        console.log("game began with roomID: ", roomId)
    })

    // All Questions
    socket.on('storeQuestions', ({ roomId, questions }) => {
        const allQuestions = currentGame[roomId]
        const qtn = allQuestions.questions
        questions.forEach((que: string) => qtn.push(que));
    })

    // Get Questions 
    socket.on('lele', ({ roomId }) => {
        const room = currentGame[roomId]
        function shuffleArray(arr: string[]) {
            for (let i = arr.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [arr[i], arr[j]] = [arr[j], arr[i]]; // swap
            }
            return arr;
        }

        const qtn = shuffleArray(room.questions);
        io.to(roomId).emit("getQuestions", qtn);
        io.to(roomId).emit("currentPlayers", room.players);
    })

    // Handle disconnects
    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
        for (const [roomId, room] of Object.entries(gameRooms)) {
            const index = room.players.findIndex((p) => p.id === socket.id);
            if (index !== -1) {
                room.players.splice(index, 1);
                io.to(roomId).emit("updatePlayers", room.players);
                if (room.players.length === 0) delete gameRooms[roomId]; // cleanup empty room
                if (room.players.length === 0) delete currentGame[roomId]; // cleanup empty room
                break;
            }
        }
    });
});

app.get('/', (req: Request, res: Response) => {
    res.send("hehehe");
})

server.listen(5000, () => console.log("Server running on 5000"));
