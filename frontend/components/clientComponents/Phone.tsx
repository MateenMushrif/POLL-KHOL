import React, { useEffect, useState } from 'react'
import { socket } from '../../socket';

interface Player {
    id: string;
    name: string;
}
interface DesktopProps {
    roomCode: string;
}

const Phone: React.FC<DesktopProps> = ({ roomCode }) => {
    const [allQuestion, setAllQuestion] = useState<string[]>([])
    const [allPlayers, setAllPlayers] = useState<Player[]>([])

    useEffect(() => {
        socket.emit("lele", { roomId: roomCode });

        const handleQuestions = (qtn: string[]) => setAllQuestion(qtn);
        const handlePlayers = (qtn: Player[]) => setAllPlayers(qtn);

        socket.on("getQuestions", handleQuestions);
        socket.on("currentPlayers", handlePlayers);

        return () => {
            socket.off("getQuestions", handleQuestions);
            socket.off("currentPlayers", handlePlayers);
        };
    }, []); // only runs once

    return (
        <div className='bg-yellow-300'>Phone</div>
    )
}

export default Phone