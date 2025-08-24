import React, { Component } from 'react';

export default class Ex2 extends Component {
  componentDidMount() {
    console.log('Component đã được mount!');
  }

  render() {
    return (
      <div>
        <h1>Component đã được mount!</h1>
      </div>
    );
  }
}
