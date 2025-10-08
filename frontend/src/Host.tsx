import React from 'react'
import './index.css'
import Question from '../components/hostComponents/Question'
import DoneOrNot from '../components/hostComponents/DoneOrNot'
import Polling from '../components/hostComponents/Polling'

const Host = () => {
    return (
        <div className='bg-red-300'>
            <div>
                <Polling />
            </div>
            <div>
                <Question />
            </div>
            <div>
                <DoneOrNot />
            </div>
        </div>
    )
}

export default Host