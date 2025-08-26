// import { useEffect } from "react";

function ExceptionHandling(){
    const data = true;
    try{
        const result = data;
        console.log(result);
    }
    catch(error){
        console.log("Error caught:",error.message);
    }
}

ExceptionHandling();
