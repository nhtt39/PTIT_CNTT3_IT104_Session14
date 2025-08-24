import React, { Component } from 'react';

interface ProductState {
  productCode: string;
  productName: string;
  price: number;
  quantity: number;
}

export default class Ex5 extends Component<{}, ProductState> {
  state = {
    productCode: '',
    productName: '',
    price: 0,
    quantity: 0
  };

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    this.setState(prevState => ({
      ...prevState,
      [name]: name === 'price' || name === 'quantity' ? parseInt(value) || 0 : value
    }));
  };

  handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { productCode, productName, price, quantity } = this.state;
    console.log({
      productCode,
      productName,
      price,
      quantity
    });
  };

  render() {
    const { productCode, productName, price, quantity } = this.state;
    return (
      <div>
        <h2>Thêm mới sản phẩm</h2>
        <form onSubmit={this.handleSubmit}>
          <div>
            <label>Mã sản phẩm</label>
            <input
              type="text"
              name="productCode"
              value={productCode}
              onChange={this.handleChange}
            />
          </div>
          <div>
            <label>Tên sản phẩm</label>
            <input
              type="text"
              name="productName"
              value={productName}
              onChange={this.handleChange}
            />
          </div>
          <div>
            <label>Giá</label>
            <input
              type="text"
              name="price"
              value={price}
              onChange={this.handleChange}
            />
          </div>
          <div>
            <label>Số lượng</label>
            <input
              type="number"
              name="quantity"
              value={quantity}
              onChange={this.handleChange}
            />
          </div>
          <button type="submit">Đăng ký</button>
        </form>
      </div>
    );
  }
}
