import { useContext } from "react"
import userContext from "./UserContext"


const InnerChild=()=>{
    const {sname,UpdateText} = useContext(userContext);
    return(
        <>
        <h1> this value is coming from inner child component {sname}</h1>
        <button onClick={UpdateText}>Update text</button>
        </>
    )
}

export{InnerChild}