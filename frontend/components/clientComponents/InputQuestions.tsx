import React from 'react'

const InputQuestions = () => {
    return (
        <div>
            <div>
                <p>Enter Question</p>
                <input type="text" /> <button>Tick</button>
            </div>
            <div>
                <p>questions entered by the player</p>
                <br />
                <p>question 1</p>
                <p>question 2</p>
                <p>question 3</p>
            </div>
            <div>
                <p>submit all questions ?</p>
                <button>submit all</button>
            </div>
        </div>
    )
}

export default InputQuestions