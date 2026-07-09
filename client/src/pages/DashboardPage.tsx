import StatCard from '../components/StatCard';
import PageHeader from '../components/PageHeader';

function DashboardPage() {
    return (
        <>
            <PageHeader
                title="Dashboard"
                description="Manage your projects, tasks, and team progress."
            />

            <section className="p-8">
                <div className="grid gap-6 md:grid-cols-4">
                    <StatCard title="Total Tasks" value={24} />
                    <StatCard title="In Progress" value={8} />
                    <StatCard title="Completed" value={12} />
                    <StatCard title="Overdue Tasks" value={88} />
                </div>

                <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
                    <h3 className="text-lg font-semibold">Recent Tasks</h3>
                    <p className="mt-2 text-sm text-slate-500">
                        Task list will be added in the next phases.
                    </p>
                </div>
            </section>
        </>
    );
}

export default DashboardPage;