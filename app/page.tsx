export default function Page() {
  return (
    <main style={{ fontFamily: "system-ui", padding: 48 }}>
      <h1>SSRF Proxy</h1>
      <p>This app fetches a user-provided URL from the server.</p>
      <a href="/api/fetch?url=http://169.254.169.254/latest/meta-data/">Try metadata URL</a>
    </main>
  );
}
