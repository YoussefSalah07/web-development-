import { useState } from 'react'

function CommentInput(props) {

  const comments = props.comments;
  const setComments = props.setComments;

  const [input, setInput] = useState("");

  function saveInputText(event) {
    setInput(event.target.value);
  }

  function addComment() {
    if (input === "") return;
    setComments([...comments, {name:"You", text:input}]);
    setInput("");
  }

  return (
    <div className="comment-input">
      <input placeholder="Write a comment" value={input} onChange={saveInputText} />
      <button onClick={addComment}>Post</button>
    </div>
  );
}

export default CommentInput