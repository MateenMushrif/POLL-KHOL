import React, { useState } from 'react'
import './index.css'
import { socket } from "../socket";
import Lobby from '../components/hostComponents/Lobby';
import Collect from '../components/hostComponents/Collect';
import Desktop from '../components/hostComponents/Desktop';

// interface Player {
//     id: string;
//     name: string;
// }

const Host = () => {

    // const [player, setPlayer] = useState<Player[]>([]);
    const [host, setHost] = useState<string>('');
    const [roomCode, setRoomCode] = useState('');
    const [currentStep, setCurrentStep] = useState<"create" | "lobby" | "collect" | "desktop">("create");

    const goToStep = (step: "create" | "lobby" | "collect" | "desktop") => {
        setCurrentStep(step);
    };

    // for step "create"
    const creatRoom = () => {
        socket.emit("createRoom", { roomId: roomCode, playerName: host });
        console.log("Room created by: ", host)
        goToStep("lobby");
    }

    // useEffect(() => {
    //     socket.on("player_joined", (player) => {
    //         setPlayers((prev) => [...prev, player]);
    //     });

    //     // Cleanup when component unmounts
    //     return () => {
    //         socket.off("player_joined");
    //     };
    // }, []);

    return (
        <div>
            {currentStep === "create" &&
                <div className='bg-red-300'>
                    <input value={roomCode} onChange={(e) => setRoomCode(e.target.value)} />
                    <input value={host} onChange={(e) => setHost(e.target.value)} type="text" name="host" id="hosto" />
                    <button onClick={creatRoom}>Create</button>
                </div>
            }
            {currentStep === "lobby" && <Lobby roomCode={roomCode} onNext={() => goToStep("collect")} />}
            {currentStep === "collect" && <Collect roomCode={roomCode} onNext={() => goToStep("desktop")} />}
            {currentStep === "desktop" && <Desktop roomCode={roomCode} />}
        </div>
    )
}

export default Host