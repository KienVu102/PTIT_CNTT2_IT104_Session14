import { Component, type FormEvent, type ChangeEvent } from "react";
import "../components_css/Ex5.css";

interface Product {
  productCode: string;
  name: string;
  price: number | string;
  quantity: number | string;
}

interface State {
  product: Product;
}

export default class Ex5 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      product: {
        productCode: "",
        name: "",
        price: "",
        quantity: "",
      },
    };
  }

  handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    this.setState((prevState) => ({
      product: {
        ...prevState.product,
        [name]: value,
      },
    }));
  };

  handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log("Thông tin sản phẩm đã nhập:", this.state.product);
  };

  render() {
    const { product } = this.state;
    return (
      <div>
        <p>Ex-5</p>
        <form onSubmit={this.handleSubmit}>
          <h1>Thêm mới sản phẩm</h1>
          <div className="form-group">
            <label htmlFor="productCode">Mã sản phẩm</label> <br />
            <input
              type="text"
              id="productCode"
              name="productCode"
              value={product.productCode}
              onChange={this.handleChange}
            />{" "}
            <br />
            <label htmlFor="name">Tên sản phẩm</label> <br />
            <input
              type="text"
              id="name"
              name="name"
              value={product.name}
              onChange={this.handleChange}
            />{" "}
            <br />
            <label htmlFor="price">Giá sản phẩm</label> <br />
            <input
              type="number"
              id="price"
              name="price"
              value={product.price}
              onChange={this.handleChange}
            />{" "}
            <br />
            <label htmlFor="quantity">Số lượng</label> <br />
            <input
              type="number"
              id="quantity"
              name="quantity"
              value={product.quantity}
              onChange={this.handleChange}
            />{" "}
            <br />
            <button type="submit" className="btn btn-primary">
              Đăng ký
            </button>
          </div>
        </form>
      </div>
    );
  }
}
