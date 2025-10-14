import React, { useEffect, useState } from 'react'
import { socket } from '../../socket';
import DoneOrNot from '../hostComponents/Desktop components/DoneOrNot';

interface WaitingProps {
    onNext: (step: "join" | "waiting" | "question" | "phone") => void;
}
type Player = {
    id: string;
    name: string;
}
const Waiting: React.FC<WaitingProps> = ({ onNext }) => {
    const [player, setPlayer] = useState<string>('')

    useEffect(() => {
        const addPlayer = (data: Player) => {
            const joined = data
            console.log('dsasdf', joined.name)
            setPlayer(joined.name); // <-- add new player
        };
        socket.on("newPlayer", addPlayer);

        const begin = (wait: string) => {
            if (wait === 'starto') {
                onNext("phone");
            }
        }
        socket.on("begin?", begin)

        const proceed = (wait: string) => {
            if (wait === 'go') {
                onNext("question");
            }
        }
        socket.on("ready?", proceed)

        // optional cleanup
        return () => {
            socket.off("newPlayer", addPlayer);
            socket.off("ready?", proceed)
        };
    }, []);
    return (
        <div>
            <div>Waiting for players to join in...</div>
            <p>{player} joined the game</p>
            {player &&
                <DoneOrNot />
            }
        </div>
    )
}

export default Waiting