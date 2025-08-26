// import ExceptionHandling from './ExceptionHandling'
import { useState , useEffect } from 'react';
import ReactDOM from 'react-dom/client'
import Timer from './Timer'
import UseEffectOneMet from './UseEffectOneMet'
import DependecyEx from './DependecyEx'
import Api from './Api';

const App = () =>{

    const [ count , setCount] = useState(0)

    useEffect(() => {
        console.log("Hello World")
    },[count])
    return(
        <>
        <h1>This is a useEffect Hook</h1>
        <button onClick={() => setCount(count + 1)}>Click ME!!</button>
        <p>count:{count}</p>
        {/* <ExceptionHandling/> */}
        <Timer/>
        <UseEffectOneMet/>
        <DependecyEx/>
        <Api/>
        </>
    )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App/>)