
function App() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="flex min-h-screen">
        <aside className="w-64 bg-slate-950 text-white">
          <div className="border-b border-slate-800 px-6 py-5">
            <h1 className="text-lg font-semibold">My Trello</h1>
            <p className="mt-1 text-sm text-slate-400">Task Management</p>
          </div>

          <nav className="space-y-1 px-4 py-6">
            <a className="block rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium" href="#">
              Dashboard
            </a>
            <a className="block rounded-lg px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800" href="#">
              Projects
            </a>
            <a className="block rounded-lg px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800" href="#">
              Tasks
            </a>
            <a className="block rounded-lg px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800" href="#">
              Team
            </a>
            <a className="block rounded-lg px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800" href="#">
              Settings
            </a>
          </nav>
        </aside>

        <main className="flex-1">
          <header className="border-b border-slate-200 bg-white px-8 py-5">
            <h2 className="text-2xl font-semibold">Dashboard</h2>
            <p className="mt-1 text-sm text-slate-500">
              Manage your projects, tasks, and team progress.
            </p>
          </header>

          <section className="p-8">
            <div className="grid gap-6 md:grid-cols-4">
              <div className="rounded-xl bg-white p-6 shadow-sm">
                <p className="text-sm text-slate-500">Total Tasks</p>
                <p className="mt-2 text-3xl font-bold">24</p>
              </div>

              <div className="rounded-xl bg-white p-6 shadow-sm">
                <p className="text-sm text-slate-500">In Progress</p>
                <p className="mt-2 text-3xl font-bold">8</p>
              </div>

              <div className="rounded-xl bg-white p-6 shadow-sm">
                <p className="text-sm text-slate-500">Completed</p>
                <p className="mt-2 text-3xl font-bold">12</p>
              </div>

              <div className="rounded-xl bg-white p-6 shadow-sm">
                <p className="text-sm text-slate-500">Overdue Tasks</p>
                <p className="mt-2 text-3xl font-bold">88</p>
              </div>
            </div>

            <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold">Recent Tasks</h3>
              <p className="mt-2 text-sm text-slate-500">
                Task list will be added in the next phases.
              </p>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default App;

