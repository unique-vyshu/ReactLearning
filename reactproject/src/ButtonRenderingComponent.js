const ButtonRenderingComponent=(props)=>{
    let {isLoggedIn}=props;
    //  if(!isLoggedIn){
    //        return <button type="button" class="btn btn-primary">Login</button>
    //     }
    //     else{
    //        return <button type="button" class="btn btn-primary">Logout</button>
    //     }

    switch(isLoggedIn){
        case true: return  <button type="button" class="btn btn-primary">Logout</button>
                    break;
        case false: return  <button type="button" class="btn btn-primary">Login</button>
                    break;
        default:return null;
    }
}

export {ButtonRenderingComponent}