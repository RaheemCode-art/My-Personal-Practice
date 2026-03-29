import React, { useState } from 'react'

function LiveTextMirror() {
    const [text, setText] = useState("")
    
  return (
    <div className="live-mirror">
      <h1>Live Text Mirror</h1>
      <input value={text} onChange={(event)=>setText(event.target.value)} type="text" className="mirror-input" />
      <h1>{text}</h1>
    </div>
  )
}

export default LiveTextMirror
