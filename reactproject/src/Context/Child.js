import { useContext } from "react"
import userContext from "./UserContext"
import { InnerChild } from "./InnerChild";


const Child=()=>{
    const {sname} = useContext(userContext);
    return(
        <>
<h1> this value is coming from child component {sname}</h1>

<InnerChild/>
        </>
    )
}

export{Child}