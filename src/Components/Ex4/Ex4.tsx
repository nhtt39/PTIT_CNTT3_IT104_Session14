import React, { Component } from 'react';

interface SloganState {
  slogan: string;
  isClicked: boolean;
}

export default class Ex4 extends Component<{}, SloganState> {
  state = {
    slogan: 'Học code để làm',
    isClicked: false
  };

  handleChangeState = () => {
    if (!this.state.isClicked) {
      this.setState(prevState => ({
        slogan: prevState.slogan === 'Học code để làm' ? 'Học code để thành công, C6 lên!!' : 'Học code để làm',
        isClicked: true
      }));
    }
  };

  render() {
    return (
      <div>
        <h1>Slogan: "{this.state.slogan}"</h1>
        <button onClick={this.handleChangeState} disabled={this.state.isClicked}>Change state</button>
      </div>
    );
  }
}
