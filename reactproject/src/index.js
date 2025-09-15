import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import {App,Hello,FirstComponentClass,SecondComponentClass} from './App';
import reportWebVitals from './reportWebVitals';
import { ConditionalComponent } from './ConditionalComponent';
import { HooksPractice, UsersRender } from './HooksPractice';
import {ControlledForm,UnControlledForm } from './ControlledAndUncontrolled';
import { MainRoutes } from './RoutingExample/MainRoutes';
import { Parent } from './Context/Parent';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* <App /> */}
    {/* <Hello name="Vyshnavi" address="somewhere"/>
    <FirstComponentClass name="Supraja"/>
    <SecondComponentClass/> */}

    {/* <ConditionalComponent/> */}
{/* <UsersRender/>
<ControlledForm/>
<UnControlledForm/> */}
{/* <MainRoutes/> */}
<Parent/>
  </React.StrictMode > 
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();

//props - > 

//state -> 