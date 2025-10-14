import React, { useEffect, useState } from 'react'
import { socket } from "../../socket";


type Player = {
    id: string;
    name: string;
}
interface LobbyProps {
    // setPlayer: React.Dispatch<React.SetStateAction<Player[]>>;
    roomCode: string;
    onNext: () => void;
}
const Lobby: React.FC<LobbyProps> = ({ roomCode, onNext }) => {

    const [players, setPlayers] = useState<Player[]>([])

    useEffect(() => {

        // Handler for updates from backend
        const handlePlayersUpdate = (data: { players: Player[] }) => {
            console.log("datat: ", data)
            setPlayers(data.players || []);
        };
        const addPlayer = (data: Player[]) => {
            setPlayers((prev) => [...prev, data[data.length - 1]]); // <-- add new player
        };
        socket.emit("listPlayers", { roomId: roomCode })
        socket.on("roomCreated", handlePlayersUpdate);
        socket.on("updatePlayers", addPlayer);

        // optional cleanup
        return () => {
            socket.off("roomCreated", handlePlayersUpdate);
            socket.off("updatePlayers", addPlayer);
        };
    }, []);

    const startGame = () => {
        socket.emit("startGame", { roomId: roomCode, players: players })
        // setPlayer(players);
        onNext();
    }

    return (
        <div className='h-[100vh] flex flex-col justify-center items-center'>
            <div className='bg-red-200'>
                <button onClick={startGame} className='py-2 px-4'>Start</button>
            </div>
            <div className='bg-green-300 mt-4'>
                list of players here
                <div>
                    {players.map((player) => (
                        <p>player: {player.name}</p>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Lobby