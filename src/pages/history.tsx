import PrivateLayout from "../components/PrivateLayout";
import { usePrivateNavItems } from "../hooks/usePrivateNavItems";

export default function HistoryPage() {
  const navItems = usePrivateNavItems();

  return (
    <PrivateLayout navItems={navItems} activeKey="history">
      <div className="dashboard-panel">
        <h2>Riwayat Terjemahan</h2>
        <p>Daftar riwayat akan muncul di sini setelah fitur terhubung ke API.</p>
        <ul className="mt-6 space-y-3">
          {MOCK_HISTORY.map((item) => (
            <li key={item.id} className="rounded-2xl border border-slate-100 p-4">
              <p className="text-sm text-slate-500">{item.source}</p>
              <p className="text-base font-semibold text-slate-900">{item.target}</p>
            </li>
          ))}
        </ul>
      </div>
    </PrivateLayout>
  );
}

const MOCK_HISTORY = [
  { id: 1, source: "Halo dunia", target: "Hello world" },
  { id: 2, source: "Apa kabar?", target: "How are you?" },
  { id: 3, source: "Terima kasih", target: "Thank you" },
];
