import { useState } from "react";

const Counter = ()=>{
    const [count, setCount] = useState(6);
    const [name, setName] = useState("");
    return(
        <>
         <div>
             <h1>Count: {count}</h1>

            <button onClick={()=>setCount(count+1)}>
                Increase
            </button>
             <button onClick={()=>setCount(count-1)}>
                Decrease
            </button>
             <button onClick={()=>setCount(0)}>
                Reset
            </button> 
        </div>
         {/* <div>
            <input
                type="text"
                onChange={(event) => setName(event.target.value)}
            />

            <h2>Hello {name}</h2>
        </div> */}
        </>
    )
}

export default Counter