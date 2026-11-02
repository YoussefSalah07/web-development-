import { useState } from 'react'
import CommentInput from './CommentInput.jsx'
import Comments from './Comments.jsx'
import './App.css'

function App() {

  const [comments, setComments] = useState([
    {name:"Sara", text:"Great explanation of components!"},
    {name:"Omar", text:"Props finally make sense to me."},
    {name:"Ali", text:"Can we do a lab on useState next week?"},
    {name:"You", text:"Thanks for the lab"},
  ])

  return (
    <div className="container">
      <CommentInput comments={comments} setComments={setComments} />
      <Comments comments={comments}/>
    </div>
  )
}

export default App