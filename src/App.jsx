import { useEffect, useState } from "react";
import { PackagePlus } from "lucide-react";
import Header from "./components/Header";
import ItemCard from "./components/ItemCard";
import { getHealthCheck, getItems } from "./services/api";

function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const data = await getItems();
      setItems(data);
      setLoading(false);
    }
    loadData();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="p-8 max-w-6xl mx-auto">
        <header className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-slate-800">Nearby Reports</h2>
          <p className="text-slate-500">Items found in Victoria</p>
        </header>

        {loading ? (
          <p className="text-center text-blue animate-pulse">Scanning...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </main>
    </div>   
  );
}

export default App;