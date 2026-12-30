import WebsiteLayout from "../WebsiteLayout.jsx";

export default function WebsiteNotFoundPage() {
  return (
    <WebsiteLayout
      title="Page Not Found | Lumos"
      description="The page you requested could not be found."
    >
      <div className="container" style={{ padding: "80px 15px", textAlign: "center" }}>
        <h1>Page Not Found</h1>
        <p>The page you are looking for is not available.</p>
        <p>
          <a href="/">Back to Home</a>
        </p>
      </div>
    </WebsiteLayout>
  );
}
