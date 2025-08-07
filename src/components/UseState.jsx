import React, { useState } from 'react'
import "./UseState.css"

const UseState = () => {

  const [val, setVal] = useState({name:"arish",lname:"hamza",isBanned:true})
//   function handler()
//   {
//     setScore(200)
//   }
  return (
    <div className='wrapper'>
        Name:{val.name}<br />
        lname:{val.lname} <br />
        isBanned:{val.isBanned.toString()}
       <div>
       <button className={val.isBanned ? "cadetBlueBtn" : "redBtn"} onClick={()=>{setVal({...val, isBanned : !val.isBanned})}}>Click</button>
        </div> 
    </div>
  )
}

export default UseState