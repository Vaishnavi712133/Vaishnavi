//CLASS BASED COMPONENTS

/* import { Component } from "react";

class LifeCycle extends Component{
    constructor(props){
        super(props);
        this.state={count:0};
        console.log("Components is created-Log From constructor function")
    }
    componentDidMount(){//assign the after creating the constructor
        console.log("componentDidMount is called after the creation")
    }
    componentDidUpdate(prevprops,prevstate){//After updating the props or state
        console.log("Somthing is updated")
        console.log("Previous state",prevstate.count);
        console.log("current state",this.state.count);
    }
    componentWillUnmount(){
        console.log("Child Component is unmounted")
    }
    render(){
        return(
            <div>
            <h1>Hello,World! {this.state.name}</h1>
           
            
             <button onClick={()=>{
                if(this.state.showChild==true){
                    this.setState({showChild:false})
                }
                else{
                    this.setState({showChild:true})
                }
            }}>update</button> 
            </div>
           
        );

    }
}
export default LifeCycle; */
 /* import { Component } from "react";
class LifeCycle extends Component{
    constructor(props){
        super(props);
        this.state={count:0};
    }
    componentDidMount(){
        console.log("Child component is created")
    } 
    componentWillUnmount(){
        console.log("Child Component is unmounted")
    }
    render(){
        return(
            <>
                <h1>💀☠️Iam a Child Component
                </h1>
            <h1>Hello,World! {this.state.name}</h1>
             <button onClick={()=>{
                this.setState({count:this.state.count+1})
            }}>update</button>  
            </>
           
        );

    }
}
export default LifeCycle;   */

import { Component } from "react";

class LifeCycle extends Component{
    constructor(props){
        super(props);
        this.state={count:0};
        console.log("Components is created-Log From constructor function")
    }
    componentDidMount(){//assign the after creating the constructor
        console.log("componentDidMount is called after the creation")
    }
    componentDidUpdate(prevprops,prevstate){//After updating the props or state
        console.log("Somthing is updated")
        console.log("Previous state",prevstate.count);
        console.log("current state",this.state.count);
    }
    /* componentWillUnmount(){
        console.log("Child Component is unmounted")
    } */
    render(){
        return(
            <div>
            <h1>Hello,World! {this.state.name}</h1>
            

            
             <button onClick={()=>{
                this.setState({count:this.state.count+1})
            }}>update</button> 
            </div>
           
        );

    }
}
export default LifeCycle;
 