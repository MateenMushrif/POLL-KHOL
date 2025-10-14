import React, { useEffect, useState } from 'react'
import { socket } from '../../socket';
import Question from './Desktop components/Question'
import DoneOrNot from './Desktop components/DoneOrNot'
import Polling from './Desktop components/Polling'

interface Player {
    id: string;
    name: string;
}
interface DesktopProps {
    roomCode: string;
}

const Desktop: React.FC<DesktopProps> = ({ roomCode }) => {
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
        <div>
            <div className='h-[60vh] bg-blue-300 flex justify-center items-center'>
                <Polling />
            </div>
            <div className='h-[40vh] bg-red-300 flex justify-center items-center'>
                <Question />
            </div>
            <div className='h-[60vh] bg-green-300 flex justify-center items-center'>
                <DoneOrNot />
            </div>
        </div>
    )
}

export default Desktop