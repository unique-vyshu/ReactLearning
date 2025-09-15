import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./CounterSlicer"
import userReducer from "./UserSlicer"
const Store = configureStore(
    {
        reducer:{
            counter:counterReducer,
            users:userReducer
        }
    }
)

export default Store;