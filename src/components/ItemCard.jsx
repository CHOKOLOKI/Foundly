export default function ItemCard({ item }) {
    const isFound = item.status === "Found" || item.category === "Found";

    return (
        <div className="bg-pink-100/70 backdrop-blur-md border border-pink-200/60 p-4 rounded-3xl shadow-sm space-y-3">
            {/* Header Info */}
            <div className="flex items-center space-x-3">
                <div classname="w-10 h-10 rounded-full bg-pink-200 border border-pink-300 flex items-center justify-center text-pink-500 flex-shrink-0">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 - 11=8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                </div>

                <div className="flex-1">
                    <div className="flex items-center space-x-2">
                        <span className="font-semibold text-gray-800 text-sm"> {item.author || "John Doe"}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                            isFound ? "bg-pink-500 text-white" : "bg-rose-400 text-white"
                        }`}>
                            {isFound ? "Found" : "Lost"}
                        </span>
                    </div>
                    <p className="text-xs text-gray-500">{item.location || "Victoria, BC, Canada"}</p>
                </div>
            </div>
        </div>
    )
}