import { useState } from "react";
import userContext from "./UserContext";
import { Child } from "./Child";
const Parent=()=>{
const [fname,setFname]=useState("Vyshnavi");

const UpdateText=()=>{
    setFname("Abcd")
}
return(
    <>
    <userContext.Provider value={{sname:fname,UpdateText}} >
        <Child/>
    </userContext.Provider>
    </>
)
}

export{Parent}