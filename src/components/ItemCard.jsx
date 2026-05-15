export default function ItemCard({ item }) {
    return (
        <div className="bg-slate-800/50 border border-slate-700 p-5 rounded-2xl hover:border-blue-500/50 transition-all group">
            <div className=" flex justify-between items-start mb-3">
                <h3 className="text-xl font-semibold text-white group-hover: text-blue-400 transition-colors">
                    {item.name}
                </h3>
                <span className="bg-blue-500/10 text-blue-500 text-xs px-2 py-1 rounded-md uppercase font-bold tracking-wider">
                    {item.category}
                </span>
            </div>
            <p className="text-slate-400 text-slate-400 text-sm mb-4 line-clamp-2">
                {item.description}
            </p>
            <div className="flex items-center text-xs text-slate-500 italic">
                📍 {item.latitude.toFixed(4)}, {item.longitude.toFixed(4)}
            </div>
        </div>
    );
}