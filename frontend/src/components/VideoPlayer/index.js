import React, { Component } from 'react';
import './index.css';

class VideoPlayer extends Component {
  constructor(props) {
    super(props);
    this.canvasRef = React.createRef();
    this.player = null;
  }

  componentDidMount() {
    if (window.StreamedianPlayer && this.props.wsUrl) {
      this.player = new window.StreamedianPlayer({
        canvas: this.canvasRef.current,
        ws: this.props.wsUrl,
        live: true,
      });
      this.player.play();
    }
  }

  componentWillUnmount() {
    if (this.player) {
      this.player.stop();
      this.player = null;
    }
  }

  render() {
    return (
      <canvas
        ref={this.canvasRef}
        width={640}
        height={480}
        className="video-canvas"
      ></canvas>
    );
  }
}

export default VideoPlayer;

