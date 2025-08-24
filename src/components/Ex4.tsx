import { Component } from "react";

type StateType = {
  companyName: string;
};

export default class Exercise04 extends Component<object, StateType> {
  private readonly originalCompanyName: string;

  constructor(props: object) {
    super(props);

    this.originalCompanyName = "Học code sẽ thành công. Cố lên !";
    this.state = {
      companyName: this.originalCompanyName,
    };
  }

  shouldComponentUpdate(): boolean {
    return false;
  }

  changeName = () => {
    this.setState((prevState) => ({
      companyName:
        prevState.companyName === "Học code để đi làm"
          ? this.originalCompanyName
          : "Học code để đi làm",
    }));
  };

  render() {
    console.log("Component đã được render");
    return (
      <div>
        <p>Ex-4</p>
        <h3>
          Công ty: <span className="companyName">{this.state.companyName}</span>
        </h3>
        <button onClick={this.changeName}>Change</button>
      </div>
    );
  }
}
