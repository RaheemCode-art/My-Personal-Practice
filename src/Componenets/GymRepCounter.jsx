import React from 'react'
import { useState } from 'react'
function GymRepCounter() {
    const [rep, setRep] = useState(0)
    const addRep = ()=>{
        setRep (rep + 1)
    }
    const resetRep = ()=>{
        setRep(0)
    }

    return (
        <div className="gym-counter">
            <h1>Gym Rep Counter</h1>
        <h1>Reps : {rep}</h1>
        <button onClick={addRep} className="gym-button">Add</button>
        <button onClick={resetRep} className="gym-button">Reset</button>
        </div>
    )
}

export default GymRepCounter
