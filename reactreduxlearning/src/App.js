import logo from './logo.svg';
import './App.css';
import {useSelector,useDispatch} from "react-redux";
import { decrement, increment } from './StoreFolder/CounterSlicer';
import { Routes, Route } from 'react-router-dom';
import { ViewUsers } from './ViewUsers';
import { AddUser } from './AddUser';
function App() {
  const count = useSelector((state)=> state.counter.value)
  const dispatch = useDispatch();
  return (
  //  <>
    <Routes>
            <Route path="/" element={<ViewUsers />} />
            <Route path="/adduser" element={<AddUser />} />
        </Routes>
/* <h2>{count}</h2>

<button onClick={()=>dispatch(increment())}>+</button>
<button onClick={()=>dispatch(decrement())}>-</button>
   </> */
  );
}

export default App;
