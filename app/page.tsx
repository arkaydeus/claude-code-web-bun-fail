export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%)",
      }}
    >
      <div
        style={{
          textAlign: "center",
          maxWidth: "800px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "1.5rem",
            marginBottom: "2rem",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              fontSize: "4rem",
              fontWeight: "bold",
              background: "linear-gradient(135deg, #f97316, #ea580c)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Bun
          </div>
          <span style={{ fontSize: "2rem", color: "#666" }}>+</span>
          <div
            style={{
              fontSize: "4rem",
              fontWeight: "bold",
              background: "linear-gradient(135deg, #d4a574, #c99c64)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Claude Code
          </div>
        </div>

        <h1
          style={{
            fontSize: "2.5rem",
            fontWeight: 600,
            marginBottom: "1rem",
            color: "#fff",
          }}
        >
          Built with Claude Code Web
        </h1>

        <p
          style={{
            fontSize: "1.25rem",
            color: "#a0a0a0",
            marginBottom: "2rem",
            lineHeight: 1.6,
          }}
        >
          This Next.js application was created entirely using Claude Code Web,
          demonstrating that it can use <strong style={{ color: "#f97316" }}>Bun</strong> as the package manager.
        </p>

        <div
          style={{
            display: "flex",
            gap: "1rem",
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: "3rem",
          }}
        >
          <div
            style={{
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: "12px",
              padding: "1.5rem 2rem",
              minWidth: "200px",
            }}
          >
            <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>
              <BunIcon />
            </div>
            <h3 style={{ fontSize: "1.1rem", marginBottom: "0.25rem" }}>Bun</h3>
            <p style={{ fontSize: "0.875rem", color: "#888" }}>Package Manager</p>
          </div>

          <div
            style={{
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: "12px",
              padding: "1.5rem 2rem",
              minWidth: "200px",
            }}
          >
            <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>
              <NextIcon />
            </div>
            <h3 style={{ fontSize: "1.1rem", marginBottom: "0.25rem" }}>Next.js 16</h3>
            <p style={{ fontSize: "0.875rem", color: "#888" }}>React Framework</p>
          </div>

          <div
            style={{
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: "12px",
              padding: "1.5rem 2rem",
              minWidth: "200px",
            }}
          >
            <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>
              <TypeScriptIcon />
            </div>
            <h3 style={{ fontSize: "1.1rem", marginBottom: "0.25rem" }}>TypeScript</h3>
            <p style={{ fontSize: "0.875rem", color: "#888" }}>Type Safety</p>
          </div>
        </div>

        <div
          style={{
            background: "rgba(249, 115, 22, 0.1)",
            border: "1px solid rgba(249, 115, 22, 0.3)",
            borderRadius: "12px",
            padding: "1.5rem",
            textAlign: "left",
          }}
        >
          <code
            style={{
              fontFamily: "monospace",
              fontSize: "0.9rem",
              color: "#f97316",
            }}
          >
            $ bun run dev
          </code>
          <p
            style={{
              marginTop: "0.5rem",
              fontSize: "0.875rem",
              color: "#888",
            }}
          >
            Start the development server with Bun
          </p>
        </div>
      </div>
    </main>
  );
}

function BunIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="40" r="38" fill="#FBF0DF"/>
      <ellipse cx="28" cy="38" rx="4" ry="6" fill="#333"/>
      <ellipse cx="52" cy="38" rx="4" ry="6" fill="#333"/>
      <path d="M32 52 Q40 58 48 52" stroke="#333" strokeWidth="3" fill="none" strokeLinecap="round"/>
    </svg>
  );
}

function NextIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="90" cy="90" r="88" fill="white"/>
      <path d="M75 55L135 90L75 125V55Z" fill="black"/>
      <rect x="55" y="55" width="16" height="70" fill="black"/>
    </svg>
  );
}

function TypeScriptIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="400" rx="20" fill="#3178C6"/>
      <path d="M87 200V217H135V343H170V217H218V200H87Z" fill="white"/>
      <path d="M232 343V200H326V217H268V261H318V278H268V343H232Z" fill="white"/>
    </svg>
  );
}
