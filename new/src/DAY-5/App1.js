import { Component } from "react";

class LifeCycle extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
      name: "World", // Fixed: Initialized to prevent undefined
      showChild: true // Fixed: Initialized to prevent undefined
    };
    console.log("Components is created-Log From constructor function");
  }

  componentDidMount() { //assign the after creating the constructor
    console.log("componentDidMount is called after the creation");
  }

  componentDidUpdate(prevProps, prevState) { //After updating the props or state
    console.log("Somthing is updated");
    console.log("Previous state", prevState.count);
    console.log("current state", this.state.count);
  }

  componentWillUnmount() {
    console.log("Child Component is unmounted");
  }

  render() {
    return (
      <div>
        <h1>Hello, World! {this.state.name}</h1> {/* Fixed: Added space in "Hello, World!" */}
        <button
          onClick={() => {
            if (this.state.showChild == true) {
              this.setState({ showChild: false });
            } else {
              this.setState({ showChild: true });
            }
          }}
        >
          update
        </button>
      </div>
    );
  }
}

export default LifeCycle;
