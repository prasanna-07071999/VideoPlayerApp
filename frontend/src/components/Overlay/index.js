import React, { Component } from 'react';

class Overlay extends Component {
  render() {
    const { overlay } = this.props;
    const style = {
      position: 'absolute',
      top: overlay.y,
      left: overlay.x,
      fontSize: overlay.size,
      color: 'white',
      pointerEvents: 'none',
      userSelect: 'none',
    };
    if (overlay.type === 'text') {
      return <div style={style}>{overlay.content}</div>;
    } else if (overlay.type === 'image') {
      return (
        <img
          src={overlay.content}
          alt="overlay"
          style={{ ...style, width: overlay.size, height: 'auto' }}
        />
      );
    } else if (overlay.type === 'video') {
      return (
        <video
          src={overlay.content}
          style={{ ...style, width: overlay.size, height: 'auto' }}
          autoPlay
          loop
          muted
          playsInline
        />
      );
    } else {
      return null;
    }
  }
}

export default Overlay;
