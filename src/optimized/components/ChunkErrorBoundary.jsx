import { Component } from 'react';

// A lazy page is a network request, so it can fail: the connection drops, or a
// new version was deployed and the old file no longer exists. Without an error
// boundary React would remove the whole app and leave a blank screen.
//
// React.lazy() remembers a failed import, so re-rendering cannot fix it. The
// button reloads the page instead, which fetches the current files.
class ChunkErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  // Leaving the broken page (resetKey changed) clears the message. Checking
  // prevState makes sure this is an old error, not one from the new page.
  componentDidUpdate(prevProps, prevState) {
    if (this.state.hasError && prevState.hasError && prevProps.resetKey !== this.props.resetKey) {
      // oxlint-disable-next-line react/no-did-update-set-state -- runs once, guarded above
      this.setState({ hasError: false });
    }
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="section">
        <div className="container empty-state" role="alert">
          <h2 className="section-title">This page could not be loaded</h2>
          <p>Please check your internet connection and try again.</p>
          <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>
            Reload page
          </button>
        </div>
      </div>
    );
  }
}

export default ChunkErrorBoundary;
