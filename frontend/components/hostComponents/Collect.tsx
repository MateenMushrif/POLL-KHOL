import React from 'react'
import { socket } from '../../socket'

interface CollectProp {
    roomCode: string;
    onNext: () => void;
}
const Collect: React.FC<CollectProp> = ({ roomCode, onNext }) => {

    const begin = () => {
        socket.emit("begin", { roomId: roomCode })
        onNext()
    }
    return (
        <div>
            <p>Enter any 3 questions in your own smart phones</p>
            <button onClick={begin}>Done</button>
        </div>
    )
}

export default Collect