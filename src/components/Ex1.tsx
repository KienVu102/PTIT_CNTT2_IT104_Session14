import { Component } from "react";

interface FullName {
  name: string;
}

export default class Ex1 extends Component<object, FullName> {
  constructor(props: object) {
    super(props);
    this.state = {
      name: "Vu Dinh Kien",
    };
  }
  render() {
    return (
      <div>
        <p>Ex-1</p>
        <p>Ho va ten: {this.state.name}</p>
        <br />
      </div>
    );
  }
}
