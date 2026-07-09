type StatCardProps = {
    title: string;
    value: number;
};

function StatCard({ title, value }: StatCardProps) {
    return (
        <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">{title}</p>
            <p className="mt-2 text-3xl font-bold">{value}</p>
        </div>
    );
}

export default StatCard;