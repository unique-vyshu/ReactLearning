import { useState,useRef } from "react";

const ControlledForm=()=>{
    const [firstName,setfirstName] = useState('happy');

    const handleFNameChange=(event)=>{
        setfirstName(event.target.value)

    }
const handleSubmit=(event)=>{
event.preventDefault();
}

return(
    <>
    <h1>{firstName}</h1>
    <form onSubmit={handleSubmit}>
        <input type="text" value={firstName} onChange={handleFNameChange}/>

        <button type="submit">Submit</button>
    </form>
    </>
)
}


const UnControlledForm=()=>{
const nameRef = useRef();

const handleSubmitName =(event)=>{
    event.preventDefault();
    console.log(nameRef.current.value);
}

return(
     <>
    <h1>{nameRef.current && nameRef.current.value}</h1>
    <form onSubmit={handleSubmitName}>
        <input type="text" ref={nameRef}/>

        <button type="submit">Submit</button>
    </form>
    </>
)

}

export{ControlledForm,UnControlledForm};