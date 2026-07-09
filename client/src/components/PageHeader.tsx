type PageHeaderProps = {
    title: string;
    description: string;
};

function PageHeader({ title, description }: PageHeaderProps) {
    return (
        <header className="border-b border-slate-200 bg-white px-8 py-5">
            <h2 className="text-2xl font-semibold">{title}</h2>
            <p className="mt-1 text-sm text-slate-500">{description}</p>
        </header>
    );
}

export default PageHeader;