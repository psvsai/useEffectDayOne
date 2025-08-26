
const data = new Promise((resolve , reject) =>{
    let a = 4+9;
    if(a ==  13){
        resolve("Success")
    }else{
        reject("Failed")
    }
})

// data.then((message) =>{
//     console.log("It contains " + message);
// }).catch((message) => {
//     console.log("It contains" + message);
// })


 const d = async()=> {
    try{
        const message = await data();
        console.log(message);

    }catch(error){
        console.log(error.message)
    }
}

d();