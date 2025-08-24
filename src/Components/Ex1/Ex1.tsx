import React, { Component } from 'react';

interface Exercise01State {
  userName: string;
}

export default class Ex1 extends Component<{}, Exercise01State> {
  state = {
    userName: ''
  };

  componentDidMount() {
    this.setState({ userName: 'Nguyen Hoang Nhat' }); 
  }

  render() {
    return (
      <div>
        <h1>{this.state.userName}</h1>
      </div>
    );
  }
}
