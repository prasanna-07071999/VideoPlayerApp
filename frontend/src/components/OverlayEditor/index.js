import React, { Component } from 'react';
import './index.css';

class OverlayEditor extends Component {
  constructor(props) {
    super(props);
    this.state = {
      type: props.overlay ? props.overlay.type : 'text',
      content: props.overlay ? props.overlay.content : '',
      x: props.overlay ? props.overlay.x : 0,
      y: props.overlay ? props.overlay.y : 0,
      size: props.overlay ? props.overlay.size : 20,
    };
  }

  componentDidUpdate(prevProps) {
    if (
      this.props.overlay &&
      (!prevProps.overlay || this.props.overlay._id !== prevProps.overlay._id)
    ) {
      const { type, content, x, y, size } = this.props.overlay;
      this.setState({ type, content, x, y, size });
    }
    if (!this.props.overlay && prevProps.overlay) {
      this.setState({ type: 'text', content: '', x: 0, y: 0, size: 20 });
    }
  }

  handleChange = (e) => {
    const { name, value } = e.target;
    this.setState({
      [name]: name === 'size' || name === 'x' || name === 'y' ? Number(value) : value,
    });
  };

handleSubmit = (e) => {
  e.preventDefault();
  this.props.onSave({ ...this.state, _id: this.props.overlay ? this.props.overlay._id : undefined });
};

  render() {
    const { type, content, x, y, size } = this.state;

    return (
      <form className="overlay-editor" onSubmit={this.handleSubmit}>
        <h1 className='new-edit-heading'>{this.props.overlay ? 'Edit Overlay' : 'Add New Overlay'}</h1>

        <label className='label-text'>
          Type:
          <select name="type" value={type} onChange={this.handleChange}>
            <option value="text" className='text-option'>Text</option>
            <option value="image" className='text-option'>Image (URL)</option>
            <option value="video" className='text-option'>Video (URL)</option>
          </select>
        </label>

        <label className='label-text'>
          Content:
          <input
            name="content"
            type="text"
            placeholder={type === 'text' ? 'Enter Text' : 'Enter Image URL'}
            value={content}
            onChange={this.handleChange}
            required
          />
        </label>

        <label className='label-text'>
          X Position:
          <input name="x" type="number" value={x} onChange={this.handleChange} />
        </label>

        <label className='label-text'>
          Y Position:
          <input name="y" type="number" value={y} onChange={this.handleChange} />
        </label>

        <label className='label-text'>
          Size (px):
          <input
            name="size"
            type="number"
            min="1"
            max="100"
            value={size}
            onChange={this.handleChange}
          />
        </label>

        <div className="save-cancel-button-container">
          <button type="submit" className='new-edit-save-button'>Save</button>
          {this.props.overlay && <button type="button" className='new-edit-cancel-button' onClick={this.props.onCancel}>Cancel</button>}
        </div>
      </form>
    );
  }
}

export default OverlayEditor;
