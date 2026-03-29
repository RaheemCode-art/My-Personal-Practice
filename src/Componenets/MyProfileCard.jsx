import React from 'react'

function MyProfileCard(props) {
  return (
    <div className="profile-card">
      <h1>My Profile Card</h1>
      <h2>My Name is {props.name} </h2>
      <p>Iam Student of {props.Student} </p>
    </div>
  )
}

export default MyProfileCard
