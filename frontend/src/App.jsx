function App() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-white/10">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5"
        >
          <a href="/" className="flex items-center gap-3 font-semibold tracking-tight">
            <span className="grid size-9 place-items-center rounded-xl bg-cyan-400 text-lg font-black text-slate-950">
              H
            </span>
            <span className="text-xl">HireHub</span>
          </a>
          <a
            href="#opportunities"
            className="rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-cyan-300 hover:text-cyan-200"
          >
            Explore opportunities
          </a>
        </nav>
      </header>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-32">
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.22em] text-cyan-300">
            A clearer way to hire
          </p>
          <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
            Find the right opportunity. Build the right team.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-400">
            HireHub brings job discovery and structured recruitment into one
            organized experience for candidates and hiring teams.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              id="opportunities"
              href="#how-it-works"
              className="rounded-lg bg-cyan-300 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-200"
            >
              Discover HireHub
            </a>
            <a
              href="https://github.com/lidetugebeye1212-dotcom/HireHub-Job-Board-and-Applicant-Tracking"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-white/15 px-5 py-3 font-semibold text-slate-100 transition hover:border-white/40"
            >
              View project
            </a>
          </div>
        </div>

        <div
          id="how-it-works"
          className="rounded-2xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-cyan-950/30"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <div>
              <p className="text-sm text-slate-400">Recruitment workspace</p>
              <h2 className="mt-1 text-xl font-semibold">Hiring overview</h2>
            </div>
            <span className="rounded-full bg-amber-300/10 px-3 py-1 text-xs font-medium text-amber-200">
              Foundation stage
            </span>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-slate-800 p-5">
              <p className="text-sm text-slate-400">For candidates</p>
              <p className="mt-3 text-2xl font-semibold">Discover</p>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Search roles and follow application progress.
              </p>
            </div>
            <div className="rounded-xl bg-slate-800 p-5">
              <p className="text-sm text-slate-400">For hiring teams</p>
              <p className="mt-3 text-2xl font-semibold">Organize</p>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Manage vacancies and review applicants consistently.
              </p>
            </div>
          </div>
          <div className="mt-4 rounded-xl border border-dashed border-white/15 p-5">
            <p className="text-sm font-medium text-cyan-200">Built around clarity</p>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Structured hiring stages, transparent status history, and
              permission-controlled candidate information.
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-6 text-center text-sm text-slate-500">
        HireHub · Job Board and Applicant Tracking
      </footer>
    </main>
  )
}

export default App
