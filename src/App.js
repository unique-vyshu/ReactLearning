import logo from './logo.svg';
import './App.css';

import { Component } from 'react';

function App() {
  return (
    <h1>Hello</h1>
  );
}

function Hello(props){
return(
  <p>Welcome {props.name} you are from {props.address}</p>
)
}

class FirstComponentClass extends Component{
   showAlert=()=>{
    alert("this is an alert")
  }
  render(){
    return(
      <div>
    <h1>Hii {this.props.name}</h1>
<button onClick={this.showAlert}>Click me for alert</button>
</div>
  )
  }
}

class SecondComponentClass extends Component{
  state={
    text:"text1"
  };

  ChangeText= ()=>{
    this.setState({text:"new text"})
  }

  render(){
    return(
      <div>
      <p>This is the text {this.state.text}</p>
      <button onClick={this.ChangeText}>Change Text</button>
</div>
    )
  }
}

export {App,Hello,FirstComponentClass,SecondComponentClass};
