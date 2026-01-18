import Icon from '@/components/ui/Icon';

interface StatCardProps {
    title: string;
    value: string | number;
    icon: string;
    color?: 'brown' | 'green' | 'blue' | 'red' | 'purple';
}

const colorClasses = {
    brown: 'from-amber-700 to-amber-800',
    green: 'from-emerald-600 to-emerald-700',
    blue: 'from-blue-600 to-blue-700',
    red: 'from-red-600 to-red-700',
    purple: 'from-purple-600 to-purple-700',
};

export default function StatCard({ title, value, icon, color = 'brown' }: StatCardProps) {
    return (
        <div className="overflow-hidden rounded-2xl bg-white shadow-lg transition-transform hover:scale-105">
            <div className={`bg-gradient-to-r ${colorClasses[color]} p-4 flex items-center justify-center`}>
                <Icon name={icon} size="4xl" className="text-white" />
            </div>
            <div className="p-4">
                <p className="text-sm font-semibold text-stone-600">{title}</p>
                <p className="text-2xl font-bold text-stone-800">{value}</p>
            </div>
        </div>
    );
}
