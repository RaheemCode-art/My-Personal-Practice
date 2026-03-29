import React from 'react'
import Card from './Componenets/MyProfileCard'
import MyProfileCard from './Componenets/MyProfileCard'
import MyMentorCard from './Componenets/MyMentorCard'
import ThemeToggle from './ThemeToggle'
import GymRepCounter from './Componenets/GymRepCounter'
import LiveTextMirror from './Componenets/LiveTextMirror'
import ShowHideSecretBox from './Componenets/ShowHideSecretBox'
import MyTodolist from './Componenets/MyTodolist'

function App() {
  return (
    <>
      <h1 style={{display:'flex', justifyContent:'center',  }}> Practice</h1>
      <div className="task-section profile-section">
        <MyProfileCard name="Raheem" Student="Software Engineering" />
      </div>
      <hr />
      <div className="task-section mentor-section">
        <MyMentorCard name="Sir Aeiyan" office="zetstol"  />
      </div>
      <hr />
      <div className="task-section theme-section">
        <ThemeToggle/>
      </div>
      <hr />
      <div className="task-section gym-section">
        <GymRepCounter/>
      </div>
      <hr />
      <div className="task-section live-section">
        <LiveTextMirror/>
      </div>
      <hr />
      <div className="task-section secret-section">
        <ShowHideSecretBox/>
      </div>
      <hr />
      <div className="task-section todo-section">
        <MyTodolist/>
      </div>
    </>
  )
}

export default App
