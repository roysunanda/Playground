// The HOC: it receives a component and returns a new component
function withBorder(WrappedComponent) {
  // The new component. It renders the original inside a styled box.
  function WithBorder(props) {
    return (
      <div
        style={{
          border: "2px solid purple",
          borderRadius: "8px",
          padding: "10px",
          margin: "8px",
        }}
      >
        {/* Pass every prop down to the original component */}
        <WrappedComponent {...props} />
      </div>
    );
  }

  // Helpful name for React DevTools (optional, but good habit)
  WithBorder.displayName = `WithBorder(${WrappedComponent.name || "Component"})`;

  // Give back the new component
  return WithBorder;
}

export default withBorder;
