import React, { Component } from 'react';
import './index.css';

class OverlayList extends Component {
  handleSelect = (id) => {
    this.props.onSelect(id);
  };

  render() {
    const { overlays } = this.props;
    if (overlays.length === 0) return <p>No overlays found.</p>;

    return (
      <div className="overlay-list">
        <h2 className='overlaylist-heading'>Overlay List</h2>
        <ul className="list-container">
          {overlays.map((overlay) => (
            <li
              key={overlay._id}
              className="overlay-item"
              style={{ cursor: 'pointer' }}
              onClick={() => this.handleSelect(overlay._id)}
            >
              <span className='span-option'>
                {overlay.type === 'text'
                  ? 'Text'
                  : overlay.type === 'image'
                  ? 'Image'
                  : 'Video'}
                : {overlay.content}
              </span>
              <div className='button-container'>
                <button className='edit-button'
                  onClick={(e) => {
                    e.stopPropagation();
                    this.props.onEdit(overlay);
                  }}
                >
                  Edit
                </button>
                <button className='edit-button'
                  onClick={(e) => {
                    e.stopPropagation();
                    this.props.onDelete(overlay._id);
                  }}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}

export default OverlayList;

