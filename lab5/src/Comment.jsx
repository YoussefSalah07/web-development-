function Comment(props) {
  const name = props.name;
  const text = props.text;

  return (
    <div className="comment">
      <div className="avatar">{name[0]}</div>
      <div className="circle">
        <b>{name}</b>
        <p>{text}</p>
      </div>
    </div>
  )
}

export default Comment