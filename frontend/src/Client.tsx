import React, { useState } from 'react'
import { socket } from '../socket';
import Waiting from '../components/clientComponents/Waiting'
import Phone from '../components/clientComponents/Phone'
import InputQuestions from '../components/clientComponents/InputQuestions'

// { setUsers, setUserQuestions }
const Client = () => {
    const [name, setName] = useState("");
    const [roomCode, setRoomCode] = useState('');
    const [currentStep, setCurrentStep] = useState<"join" | "waiting" | "question" | "phone">("join");

    const goToStep = (step: "join" | "waiting" | "question" | "phone") => {
        setCurrentStep(step);
    };

    const handleJoin = () => {
        socket.emit("joinRoom", { roomId: roomCode, playerName: name });
        goToStep("waiting");
    };
    return (
        <div>
            {currentStep === "join" &&
                <div>
                    <input value={roomCode} onChange={(e) => setRoomCode(e.target.value)} />
                    <input value={name} onChange={(e) => setName(e.target.value)} />
                    <button onClick={handleJoin}>Join</button>
                </div>
            }
            {currentStep === "waiting" && <Waiting onNext={goToStep} />}
            {currentStep === "question" && <InputQuestions roomCode={roomCode} onNext={goToStep} />}
            {currentStep === "phone" && <Phone roomCode={roomCode} />}
        </div>
    )
}

export default Client