export default function ErrorBanner({ error }) {
  if (!error) return null;

  return (
    <div style={{ marginTop: 20, color: "red" }}>
      <strong>Error:</strong> {error}
    </div>
  );
}
