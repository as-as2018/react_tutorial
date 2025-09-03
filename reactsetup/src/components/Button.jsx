// types of components
// 1. Functional Components
//  - statelesss
//  - statefull
//  - controlled
//  - uncontrolled
// 2. Class Components


// Stateless Component
export const Button = ({text="button", click=()=>{}, cssClass=""}) => {
  return (
    <>
      <button
        className={cssClass}
        onClick={click}
      >
        {text}  
      </button>
    </>
  );
};



