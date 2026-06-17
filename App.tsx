import React, { Component } from "react";

/*
  Step 1:
  Define the type for Greeting component props.
  This ensures the name prop must always be a string.
*/
interface GreetingProps {
  name: string;
}

/*
  Greeting Component
  Converted from JavaScript to TypeScript by adding prop types.
*/
const Greeting = ({ name }: GreetingProps): JSX.Element => {
  return <div>Hello, {name}!</div>;
};

/*
  Step 2:
  Define the type for Counter component state.
  The count value must always be a number.
*/
interface CounterState {
  count: number;
}

/*
  Counter Component
  Converted class component with typed state.
*/
class Counter extends Component<{}, CounterState> {
  // Initial state with TypeScript type
  state: CounterState = {
    count: 0,
  };

  /*
    Function that updates the counter.
    void means this function does not return anything.
  */
  increment = (): void => {
    this.setState({
      count: this.state.count + 1,
    });
  };

  // Render method returns JSX
  render(): JSX.Element {
    return (
      <div>
        <p>Count: {this.state.count}</p>

        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

/*
  Main App Component
  Displays both converted components.
*/
const App = (): JSX.Element => {
  return (
    <div>
      <Greeting name="Chiamaka" />

      <Counter />
    </div>
  );
};

export default App;
