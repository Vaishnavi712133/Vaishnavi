import { Component } from "react";
class LifeCycle extends Component{
    constructor(props){
        super(props);

        this.state={count:0};
    }
    render(){
        return(
            <h1>Hello,World! {this.props.name}</h1>
        );

    }
}
export default LifeCycle;