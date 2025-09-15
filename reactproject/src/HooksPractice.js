// import { useState } from "react";

// const HooksPractice=()=>{
// const [firstName,setfirstName] = useState('happy');

// // const changeName=()=>{
// // setfirstName("k")
// // }

// return(
//     <>
//     <h1>Hello {firstName}</h1>
//     <button onClick={()=>setfirstName("Vyshnavi")} >Change </button>
//     </>
// )

// }

// export{HooksPractice}

import { useState,useEffect } from "react"

const UsersRender=()=>{
    const[users,setUsers]=useState(null);
    
useEffect(()=>{
     fetch("https://jsonplaceholder.typicode.com/users")
        .then((response)=>response.json())
        .then((data) => {
                        console.log(data);
                        setUsers(data);
                        });
},[])

    // const GetData=()=>
    // {
    //     fetch("https://jsonplaceholder.typicode.com/users")
    //     .then((response)=>response.json())
    //     .then((data) => {
    //                     console.log(data);
    //                     setUsers(data);
    //                     });

    // }
    return(
        <>
    {/* <button onClick={GetData}>Get</button> */}
    <ul>
            {users && users.map((user) => (
            <li >{user.name}</li>
             ))}
            </ul>
      </>
    )
} 

export{UsersRender}