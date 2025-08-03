function Button({ text, onClick, className }) {
   
    
  return (
    <button onClick={(e)=>onClick(e)} className={className}>
     {text}
    </button>
  );
}

export default Button;