import { Example2 } from "./Example2"

const Example=(props)=>{

    return(
        <>
        <h2>Welcome {props.user.fname}</h2>

        <Example2 user={props.user}/>
        </>
    )
}

export{Example}