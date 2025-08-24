import { Component } from "react";

export default class Ex2 extends Component {
  componentDidMount(): void {
    console.log("componentDidMount");
  }

  render() {
    return (
      <div>
        <p>Ex-2</p>
        <h2>Component Did Mount</h2>
      </div>
    );
  }
}
