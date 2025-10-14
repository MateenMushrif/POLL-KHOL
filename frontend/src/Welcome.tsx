import React from 'react'
import { Link } from 'react-router-dom'

const Welcome = () => {
    return (
        <div>
            <div>
                <p>Welcome to the game</p>
            </div>
            <div>
                <Link to={'/host'}><button className='border-1 bg-orange-400'>Create Room</button></Link>
                <div>
                    <Link to={'/client'}><button className='border-1 bg-green-400'>Join Room</button></Link>
                </div>
            </div>
        </div>
    )
}

export default Welcome