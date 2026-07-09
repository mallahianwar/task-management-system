import { Outlet } from 'react-router';
import Sidebar from '../components/Sidebar';

function DashboardLayout() {
    return (
        <div className="min-h-screen bg-slate-100 text-slate-900">
            <div className="flex min-h-screen">
                <Sidebar />

                <main className="flex-1">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default DashboardLayout;