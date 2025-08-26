import { use, useEffect, useState } from "react";

const DependecyEx = () =>{

    const [ count , setCount] = useState(0);
    const [ calculation , setCalculation] = useState(0);

    useEffect(()=>{
        setCalculation(() => count * 2);
    } , [count]);
    return(
        <>
        <div>
            <p>Count : {count}</p>
            <button onClick={() => setCount((count) => count + 1)}>+</button>
            <p>Calculation : {calculation}</p>
        </div>
        </>
    )
}

export default DependecyEx