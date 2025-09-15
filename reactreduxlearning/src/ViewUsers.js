import { useSelector } from "react-redux"
import { AddUser } from "./AddUser";
import { useDispatch} from "react-redux";
import {useNavigate} from "react-router-dom";
import { useState } from "react";
import { deleteUser } from "./StoreFolder/UserSlicer";
import { EditUserForm } from "./EditUser";

const ViewUsers=()=>{
    const userslist = useSelector((state)=>state.users);
const dispatch = useDispatch();
const navigate = useNavigate();
    const [editingUser, setEditingUser] = useState(null);

const [isAddClicked,isAddClickChange]=useState(null);

    const handleAddClick =()=>{
        isAddClickChange ("clicked");
    }

    const handleAddUserCallback=()=>{
        isAddClickChange(null);
    }

    const handleDeleteUser=(userId)=>{
        dispatch(deleteUser({id:userId}))
    }

    const handleEditUser=(user)=>{
        setEditingUser(user);
    }

    const handleEditUserCallback=()=>{
        setEditingUser(null);
    }
    return(
    
        <>
        
        
{isAddClicked?<></>:<button onClick={handleAddClick}>+</button>}
{editingUser?<EditUserForm user={editingUser} onCloseEdit={handleEditUserCallback}/> :<></>}
        {
            isAddClicked?<AddUser onclose={handleAddUserCallback}/> :
            userslist?userslist.map(user =>(
                <li key={user.id}>
                    {user.name} --{user.age} 
                    
                    <button onClick={()=>handleDeleteUser(user.id)}>Delete</button>

                    <button onClick={()=>handleEditUser(user)}>Edit</button>

                </li>
                
            )):<h2>User Data not found</h2>
        }
        </>
    )

}

export {ViewUsers}