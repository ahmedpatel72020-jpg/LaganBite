import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: "" };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error: String(error) };
  }

  componentDidCatch(error) {
    console.error("CRASH:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 30, fontFamily: "Arial" }}>
          <h2 style={{ color: "crimson" }}>App crashed ❌</h2>
          <p>Copy this error and send me:</p>
          <pre style={{ whiteSpace: "pre-wrap" }}>{this.state.error}</pre>
        </div>
      );
    }
    return this.props.children;
  }
}
