import { createSlice } from "@reduxjs/toolkit";
import { userData } from "../UserModel/UserData";

const userSlicer = createSlice({
    name :'users',
    initialState:userData,
    
    reducers:{
        getUsers:(state)=>{
            return state;
        },
        addUser:(state,action)=>{
        const{payload} = action;
        state.push(action.payload);
        },
        deleteUser:(state,action)=>{
            const {id} = action.payload;
            return state.filter(userData=>userData.id!=id);
        },

        editUser:(state,action)=>{
            const {id,name,age}=action.payload;
            const existingUser = state.find(userData=>userData.id==id);
            if(existingUser){
                existingUser.name = name;
                existingUser.age = age;
            }
        }
    }

})

export const {getUsers,addUser,deleteUser,editUser} = userSlicer.actions;
export default userSlicer.reducer;