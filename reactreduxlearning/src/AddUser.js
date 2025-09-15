import { useState } from "react";
import { useDispatch, useSelector } from "react-redux"
import {useNavigate} from "react-router-dom";
import { addUser } from "./StoreFolder/UserSlicer";
const AddUser=({onclose})=>{
    const {users} = useSelector((state)=>state.users)
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [user,setUser]=useState(
        {
        id:0,
        name:"",
        age:0
        }
    )

    const AddNewUser=(e)=>{
        e.preventDefault();
        dispatch(addUser(user));
        navigate("/");
        onclose();
    }

 return(
    <>
    <h1>Adding user</h1>

    <form>
        <label>Enter Id</label>
        <input name="id" type="number" value={user.id} onChange={(event)=>setUser({...user,id:event.target.value})}/>

         <label>Enter name</label>
        <input name="name" type="text" value={user.name} onChange={(event)=>setUser({...user,name:event.target.value})}/>

         <label>Enter age</label>
        <input name="age" type="number" value={user.age} onChange={(event)=>setUser({...user,age:event.target.value})}/>

        <button onClick={AddNewUser}>Add User </button>
    </form>
    </>
 )

}

export {AddUser};