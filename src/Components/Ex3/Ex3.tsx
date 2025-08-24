import React, { Component } from 'react';

interface CompanyState {
  companyName: string;
}

export default class Ex3 extends Component<{}, CompanyState> {
  state = {
    companyName: 'RikkeiSoft'
  };

  handleChangeState = () => {
    this.setState(prevState => ({
      companyName: prevState.companyName === 'RikkeiSoft' ? 'Rikkei Academy' : 'RikkeiSoft'
    }));
  };

  render() {
    return (
      <div>
        <h1>Company: {this.state.companyName}</h1>
        <button onClick={this.handleChangeState}>Change state</button>
      </div>
    );
  }
}
