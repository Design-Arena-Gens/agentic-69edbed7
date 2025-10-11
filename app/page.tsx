import Link from "next/link";

const pipelines = [
  {
    id: "cp-001",
    name: "Inbound Editorial",
    status: "Active",
    throughput: "52 docs/hr",
    stages: [
      { label: "Capture", value: 85 },
      { label: "Normalize", value: 68 },
      { label: "Dispatch", value: 92 }
    ]
  },
  {
    id: "cp-002",
    name: "Partner Feeds",
    status: "Idle",
    throughput: "Awaiting schedule",
    stages: [
      { label: "Fetch", value: 0 },
      { label: "Audit", value: 0 },
      { label: "Deliver", value: 0 }
    ]
  },
  {
    id: "cp-003",
    name: "Research Archive",
    status: "Degraded",
    throughput: "18 docs/hr",
    stages: [
      { label: "Ingest", value: 41 },
      { label: "Tag", value: 29 },
      { label: "Export", value: 17 }
    ]
  }
];

const activityFeed = [
  {
    time: "14:21",
    title: "Pipeline cp-001 dispatched 9 documents",
    detail: "Output sent to editorial CMS via webhook"
  },
  {
    time: "13:42",
    title: "Normalization rules updated",
    detail: "Whitespace trimming rule applied to inbound feeds"
  },
  {
    time: "12:05",
    title: "Partner feed handshake succeeded",
    detail: "OAuth handshake renewed for research partner"
  },
  {
    time: "10:44",
    title: "Archive export degraded",
    detail: "Latency noticed while writing to cold storage"
  }
];

export default function Page() {
  return (
    <main className="app-shell">
      <header className="top-bar">
        <div className="logo-stack">
          <span className="logo-glyph" />
          <div>
            <h1>Content Pipe</h1>
            <p>Monochrome operations console</p>
          </div>
        </div>
        <div className="session">
          <div className="session-status">
            <span className="dot" />
            <span>Connected · workspace east-edge</span>
          </div>
          <button className="ghost-button">Launch Console</button>
        </div>
      </header>

      <section className="main-layout">
        <nav className="side-rail">
          <div className="nav-group">
            <p className="group-label">Navigation</p>
            <Link href="#" className="nav-item active">
              Overview
            </Link>
            <Link href="#" className="nav-item">
              Pipelines
            </Link>
            <Link href="#" className="nav-item">
              Sources
            </Link>
            <Link href="#" className="nav-item">
              Destinations
            </Link>
            <Link href="#" className="nav-item">
              Rules
            </Link>
          </div>
          <div className="nav-group">
            <p className="group-label">Quick Actions</p>
            <button className="nav-item ghost-button">Start New Pipeline</button>
            <button className="nav-item ghost-button">Pause All Flows</button>
          </div>
          <div className="build-info">
            <p>Build 2024.09.14</p>
            <p className="muted">Last sync 4 minutes ago</p>
          </div>
        </nav>

        <div className="content-region">
          <section className="grid-stats">
            {pipelines.map((pipeline) => (
              <article key={pipeline.id} className="card">
                <header className="card-head">
                  <div>
                    <p className="muted">{pipeline.id}</p>
                    <h2>{pipeline.name}</h2>
                  </div>
                  <span
                    className={`status-chip ${pipeline.status.toLowerCase()}`}
                  >
                    {pipeline.status}
                  </span>
                </header>
                <p className="throughput">{pipeline.throughput}</p>
                <div className="stage-bars">
                  {pipeline.stages.map((stage) => (
                    <div key={stage.label}>
                      <div className="stage-head">
                        <span>{stage.label}</span>
                        <span className="muted">{stage.value}%</span>
                      </div>
                      <div className="bar-track">
                        <div
                          className="bar-fill"
                          style={{ width: `${stage.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </section>

          <section className="dual-panels">
            <article className="panel">
              <header className="panel-head">
                <h3>Activity Log</h3>
                <button className="ghost-button">Download</button>
              </header>
              <ul className="activity-list">
                {activityFeed.map((item) => (
                  <li key={item.title}>
                    <p className="timestamp">{item.time}</p>
                    <div>
                      <p className="title">{item.title}</p>
                      <p className="muted">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </article>
            <article className="panel">
              <header className="panel-head">
                <h3>System Signals</h3>
                <span className="muted">Realtime snapshot</span>
              </header>
              <div className="signals">
                <div className="signal">
                  <p className="label">Queue Depth</p>
                  <p className="value">142</p>
                  <span className="muted">Documents awaiting dispatch</span>
                </div>
                <div className="signal">
                  <p className="label">Average Latency</p>
                  <p className="value">126 ms</p>
                  <span className="muted">Across active pipelines</span>
                </div>
                <div className="signal">
                  <p className="label">Failures Today</p>
                  <p className="value degraded">3</p>
                  <span className="muted">Action required before EOD</span>
                </div>
                <div className="signal">
                  <p className="label">Throughput Trend</p>
                  <p className="value">+12%</p>
                  <span className="muted">Week over week</span>
                </div>
              </div>
            </article>
          </section>
        </div>
      </section>
    </main>
  );
}
