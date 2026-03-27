import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render shows the fallback UI.
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // Log the error to your console for debugging
    console.error("Lumina System Error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-6 bg-[#1a1111] border border-red-900/50 rounded-2xl text-center">
          <h2 className="text-red-500 font-bold mb-2">Component Load Failure</h2>
          <p className="text-xs text-gray-400 mb-4">The luxury interface encountered a rendering glitch.</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-red-900/20 text-red-400 rounded-lg text-xs hover:bg-red-900/40 transition-all"
          >
            Reload System
          </button>
        </div>
      );
    }

    return this.props.children; 
  }
}

export default ErrorBoundary;