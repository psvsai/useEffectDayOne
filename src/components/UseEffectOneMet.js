import { useEffect, useState } from "react"

const UseEffectOneMet = () =>{
    const [count , setCount ] = useState(0);

    // console.log("Start")
    useEffect(() =>{
        setTimeout(() =>{
            setCount((count) => count + 1)
        },1000)
    } , [])
    return(
        <>
        <div>
            <h2>I have rendered {count} times!</h2>
        </div>
        <div>
            <button onClick={() => setCount(count + 1)}>Click Me</button>
            <p>Present Count : {count}</p>
        </div>
        </>
    )
}

export default UseEffectOneMet