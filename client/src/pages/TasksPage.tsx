import PageHeader from '../components/PageHeader';

function TasksPage() {
    return (
        <>
            <PageHeader title='Tasks' description='Track and manage your task workflow.' />
            <section className="p-8">
                <div className="rounded-xl bg-white p-6 shadow-sm">
                    Tasks content will be added soon.
                </div>
            </section>
        </>
    );
}

export default TasksPage;