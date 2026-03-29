import React from 'react'

function MyMentorCard(props) {
  return (
    <div className="mentor-card">
      <h1>My Mentor Profile Card</h1>
      <h2>Name: {props.name} </h2>
      <p>He works at {props.office}</p>
    </div>
  )
}

export default MyMentorCard
