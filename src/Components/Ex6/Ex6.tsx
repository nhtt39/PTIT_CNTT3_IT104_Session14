import React, { Component } from 'react';

interface GenderState {
  gender: string;
}

export default class Ex6 extends Component<{}, GenderState> {
  state = {
    gender: ''
  };

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ gender: e.target.value });
  };

  handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Giới tính:', this.state.gender);
  };

  render() {
    const { gender } = this.state;
    return (
      <div>
        <h2>Giới tính:</h2>
        <form onSubmit={this.handleSubmit}>
          <label>
            <input
              type="radio"
              name="gender"
              value="Nam"
              checked={gender === 'Nam'}
              onChange={this.handleChange}
            /> Nam
          </label>
          <br />
          <label>
            <input
              type="radio"
              name="gender"
              value="Nữ"
              checked={gender === 'Nữ'}
              onChange={this.handleChange}
            /> Nữ
          </label>
          <br />
          <label>
            <input
              type="radio"
              name="gender"
              value="Khác"
              checked={gender === 'Khác'}
              onChange={this.handleChange}
            /> Khác
          </label>
          <br />
          <button type="submit">Submit</button>
        </form>
      </div>
    );
  }
}
