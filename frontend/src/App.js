import React, { Component } from 'react';
import axios from 'axios';
import VideoPlayer from './components/VideoPlayer';
import OverlayList from './components/OverlayList';
import OverlayEditor from './components/OverlayEditor';
import Overlay from './components/Overlay';
import './App.css';

class App extends Component {
  state = {
      overlays: [],
      selectedOverlayId: null,
      editingOverlay: null,
      loading: false,
      error: null,
      wsUrl: 'ws://localhost:8082',
    };

  componentDidMount() {
    this.loadOverlays();
  }

  loadOverlays = () => {
    this.setState({ loading: true, error: null });
    axios
      .get('http://localhost:5000/api/overlays')
      .then((res) => this.setState({ overlays: res.data, loading: false }))
      .catch(() => this.setState({ error: 'Failed to load overlays', loading: false }));
  };

  handleSelectOverlay = (id) => {
    this.setState({ selectedOverlayId: id });
  };

  handleEditOverlay = (overlay) => {
    this.setState({ editingOverlay: overlay });
  };

  handleDeleteOverlay = (id) => {
    axios
      .delete(`http://localhost:5000/api/overlays/${id}`)
      .then(() => {
        this.setState((prevState) => {
          const newSelectedId = prevState.selectedOverlayId === id ? null : prevState.selectedOverlayId;
          return {
            overlays: prevState.overlays.filter((each) => each._id !== id),
            editingOverlay: prevState.editingOverlay && prevState.editingOverlay._id === id ? null : prevState.editingOverlay,
            selectedOverlayId: newSelectedId,
          };
        });
      })
      .catch(() => alert('Failed to delete overlay'));
  };

  handleSaveOverlay = (overlay) => {
    if (overlay._id) {
      const { _id, ...updateData } = overlay;
      axios
        .put(`http://localhost:5000/api/overlays/${_id}`, updateData)
        .then(() => {
          this.setState((prevState) => ({
            overlays: prevState.overlays.map((each) => (each._id === _id ? overlay : each)),
            editingOverlay: null,
            selectedOverlayId: _id, 
          }));
        })
        .catch((error) => {
          console.error('Update overlay error:', error.response?.data || error.message);
          alert('Failed to update overlay');
        });
    } else {
      axios
        .post('http://localhost:5000/api/overlays', overlay)
        .then((res) => {
          this.setState((prevState) => ({
            overlays: [...prevState.overlays, { ...overlay, _id: res.data._id }],
            editingOverlay: null,
            selectedOverlayId: res.data._id,
          }));
        })
        .catch(() => alert('Failed to create overlay'));
    }
  };

  handleCancelEdit = () => {
    this.setState({ editingOverlay: null });
  };

  render() {
    const { overlays, selectedOverlayId, editingOverlay, loading, error, wsUrl } = this.state;
    const selectedOverlay = overlays.find((each) => each._id === selectedOverlayId);

    return (
      <div className="app-container">
        <h1 className="app-header">RTSP Livestream with Overlays</h1>

        <div className="video-wrapper">
          <VideoPlayer wsUrl={wsUrl} />
          <div className="overlay-container">
            {selectedOverlay ? (
              <Overlay overlay={selectedOverlay} />
            ) : (
              <p style={{ color: 'white', textAlign: 'center' }}>No overlay selected. Select An overlay to display.</p>
            )}
          </div>
        </div>

        <div className="controls-section">
          <OverlayList
            overlays={overlays}
            onEdit={this.handleEditOverlay}
            onDelete={this.handleDeleteOverlay}
            onSelect={this.handleSelectOverlay}
          />

          <OverlayEditor overlay={editingOverlay} onSave={this.handleSaveOverlay} onCancel={this.handleCancelEdit} />

          {!editingOverlay && (
            <div className="add-overlay-button">
              <button onClick={() => this.setState({ editingOverlay: {} })}>Add New Overlay</button>
            </div>
          )}
        </div>

        {loading && <p className="loading-message">Loading overlays...</p>}
        {error && <p className="error-message">{error}</p>}
      </div>
    );
  }
}

export default App;


