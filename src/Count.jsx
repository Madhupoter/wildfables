import React, { useState } from "react";


export const Count = () =>{
    const [count, setCount] = useState(0)
    const increment =() =>{
        setCount (count+1)
    }
    return(
        <button onClick={increment} > Count: {count} </button>
    )
}