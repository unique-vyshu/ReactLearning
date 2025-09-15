import { Example } from "./Example"

const Home=()=>
{
    var userobject={fname:"vyshnavi",mainaddress:"Delhi"}

    return(
        <>
        <h1>This is home page</h1>
        <Example user={userobject}/>
        </>
    )
}

export {Home}