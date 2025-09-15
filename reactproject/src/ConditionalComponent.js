import { Component } from 'react';
import { ButtonRenderingComponent } from './ButtonRenderingComponent';

class ConditionalComponent extends Component{
    state={
        isLoggedIn :false
    }
    //  renderButton= ()=>{
    //     if(!this.state.isLoggedIn){
    //        return <button type="button" class="btn btn-primary">Login</button>
    //     }
    //     else{
    //        return <button type="button" class="btn btn-primary">Logout</button>
    //     }
    // }



    render(){
        let AuthButton;
        if(!this.state.isLoggedIn){
            AuthButton = <button type="button" class="btn btn-primary">Login</button>
        }
        else{
            AuthButton = <button type="button" class="btn btn-primary">Logout</button>

        }
        return(
            <>
            <h2>Hello</h2>
            <p>Welcome to this web page</p>
            {/* {this.renderButton()} */}
            {/* <ButtonRenderingComponent isLoggedIn = {this.state.isLoggedIn}/> */}
            {/* {AuthButton} */}
            {/* {this.state.isLoggedIn?<button type="button" class="btn btn-primary">Logout</button>:<button type="button" class="btn btn-primary">Login</button>} */}
            {this.state.isLoggedIn&&<button type="button" class="btn btn-primary">Logout</button>}
            {!this.state.isLoggedIn&&<button type="button" class="btn btn-primary">Login</button>}

            </>
        )
    }
}

export {ConditionalComponent}