function App() {
  return (
    <div className="min-h-screen bg-hirehub-ink text-hirehub-text">
      <header className="border-b border-hirehub-border">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5"
        >
          <a href="/" className="flex items-center gap-3 font-semibold tracking-tight">
            <span className="grid size-9 place-items-center rounded-xl bg-hirehub-accent text-lg font-black text-hirehub-ink">
              H
            </span>
            <span className="text-xl">HireHub</span>
          </a>
          <span className="rounded-lg border border-hirehub-border px-4 py-2 text-sm font-medium text-hirehub-muted">
            Job discovery coming soon
          </span>
        </nav>
      </header>

      <main>
        <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-32">
          <div>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.22em] text-hirehub-accent">
              A clearer way to hire
            </p>
            <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
              Find the right opportunity. Build the right team.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-hirehub-muted">
              HireHub brings job discovery and structured recruitment into one
              organized experience for candidates and hiring teams.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <span className="rounded-lg bg-hirehub-accent px-5 py-3 font-semibold text-hirehub-ink">
                Candidate experience in development
              </span>
              <a
                href="https://github.com/lidetugebeye1212-dotcom/HireHub-Job-Board-and-Applicant-Tracking"
                target="_blank"
                rel="noopener noreferrer"
                aria-describedby="repository-note"
                className="rounded-lg border border-hirehub-border px-5 py-3 font-semibold text-hirehub-text transition hover:border-white/40"
              >
                View source repository
              </a>
            </div>
            <p id="repository-note" className="mt-3 text-sm text-hirehub-muted">
              Development reference link; remove or replace before the public product demo.
            </p>
          </div>

          <section
            aria-labelledby="overview-title"
            className="rounded-2xl border border-hirehub-border bg-hirehub-panel p-6 shadow-2xl shadow-cyan-950/30"
          >
            <div className="flex items-center justify-between border-b border-hirehub-border pb-5">
              <div>
                <p className="text-sm text-hirehub-muted">Recruitment workspace</p>
                <h2 id="overview-title" className="mt-1 text-xl font-semibold">
                  Hiring overview
                </h2>
              </div>
              <span className="rounded-full bg-amber-300/10 px-3 py-1 text-xs font-medium text-amber-200">
                Foundation stage
              </span>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-hirehub-panel-raised p-5">
                <p className="text-sm text-hirehub-muted">For candidates</p>
                <p className="mt-3 text-2xl font-semibold">Discover</p>
                <p className="mt-2 text-sm leading-6 text-hirehub-muted">
                  Search roles and follow application progress.
                </p>
              </div>
              <div className="rounded-xl bg-hirehub-panel-raised p-5">
                <p className="text-sm text-hirehub-muted">For hiring teams</p>
                <p className="mt-3 text-2xl font-semibold">Organize</p>
                <p className="mt-2 text-sm leading-6 text-hirehub-muted">
                  Manage vacancies and review applicants consistently.
                </p>
              </div>
            </div>
            <div className="mt-4 rounded-xl border border-dashed border-hirehub-border p-5">
              <p className="text-sm font-medium text-hirehub-accent">Built around clarity</p>
              <p className="mt-2 text-sm leading-6 text-hirehub-muted">
                Structured hiring stages, transparent status history, and
                permission-controlled candidate information.
              </p>
            </div>
          </section>
        </section>
      </main>

      <footer className="border-t border-hirehub-border px-6 py-6 text-center text-sm text-hirehub-muted">
        HireHub · Job Board and Applicant Tracking
      </footer>
    </div>
  )
}

export default App
