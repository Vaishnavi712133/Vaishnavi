/* import { Component } from "react";
class LifeCycle extends Component{
    constructor(props){
        super(props);
        this.state={count:0};
    }
    /* componentDidMount(){
        console.log("Child component is created")
    } */
   /*  componentWillUnmount(){
        console.log("Child Component is unmounted")
    }
    render(){
        return(
            <>
                <h1>💀☠️Iam a Child Component
                </h1>
            <h1>{this.state.name}</h1>
             <button onClick={()=>{
                this.setState({count:this.state.count+1})
            }}>update</button>  
            </>
           
        );

    }
}
export default LifeCycle;  */ 
import { Component } from "react";

class LifeCycle extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
      name: "Default Name" // Initialized to avoid undefined
    };
  }

  componentDidMount() {
    console.log("Child component is mounted"); // Logs on mount
  }

  componentWillUnmount() {
    console.log("Child Component is unmounted"); // Logs on unmount
  }

  render() {
    return (
      <>
        <h1>💀☠️ I am a Child Component</h1>
        <h1>{this.state.name}</h1>
        <p>Count: {this.state.count}</p> {/* Display the count */}
        <button
          onClick={() => {
            this.setState({ count: this.state.count + 1 });
          }}
        >
          Update Count
        </button>
      </>
    );
  }
}

export default LifeCycle;
