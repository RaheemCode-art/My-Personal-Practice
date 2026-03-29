import React, { useState } from 'react'

function ShowHideSecretBox() {
  const [isVisible, setIsVisible] = useState(false)
  const Toggle = () => {
    setIsVisible(!isVisible)
  }

  return (
    <>
      <h1>Secret Box</h1>
      <button onClick={Toggle} >{isVisible ? 'hide Secret' : 'Show Secret'} </button>
      {isVisible && <div>This is Secret Message</div>}
    </>
  )
}

export default ShowHideSecretBox
