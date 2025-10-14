import React, { useState } from 'react'
import { socket } from '../../socket'

interface CollectProp {
    roomCode: string;
    onNext: (step: "join" | "waiting" | "question" | "phone") => void;
}
const InputQuestions: React.FC<CollectProp> = ({ roomCode, onNext }) => {
    const [input, setInput] = useState('')
    const [questions, setQuestions] = useState<string[]>([])

    const addQustion = () => {
        setQuestions((prev) => [...prev, input])
        setInput('');
    }

    const submitQuestions = () => {
        socket.emit('storeQuestions', { roomId: roomCode, questions: questions });
        // socket.on("getQuestions", (qtn: string[]) => {
        //     console.log("small ques:", qtn);
        // });
        onNext("waiting");
    }
    return (
        <div>
            <div>
                <p>Enter Question</p>
                <input value={input} onChange={(e) => setInput(e.target.value)} type="text" name='input' placeholder='Enter question ..?' /> <button className={questions.length === 3 ? 'bg-red-500' : "bg-green-500"} disabled={questions.length === 3} onClick={addQustion}>Tick</button>
            </div>
            <div>
                <p>questions entered by the player</p>
                <br />
                {questions.map((que) => (
                    <li>{que}</li>
                ))}
            </div>
            <div>
                <p>submit all questions ?</p>
                <button onClick={submitQuestions}>submit all</button>
            </div>
        </div>
    )
}

export default InputQuestions