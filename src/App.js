import React from 'react';
import './App.css';

class XClassComp extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0
    };
  }

  increment = () => {
    this.setState(prevState => ({
      count: prevState.count + 1
    }));
  }

  decrement = () => {
    this.setState(prevState => ({
      count: prevState.count - 1
    }));
  }

  render() {
    return (
      <div className="App">
        <header className="App-header">
          <h1>Counter Application</h1>
          <div className="counter-container">
            <p className="count-display">Count: {this.state.count}</p>
            <div className="button-container">
              <button onClick={this.increment} className="increment-btn">
                Increment
              </button>
              <button onClick={this.decrement} className="decrement-btn">
                Decrement
              </button>
            </div>
          </div>
        </header>
      </div>
    );
  }
}

export default XClassComp;