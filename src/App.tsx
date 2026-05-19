import Sidebar from './components/Sidebar';
import Header from './components/Header';
import StatCard from './components/StatCard';
import RevenueLineChart from './components/RevenueLineChart';
import SalesByCategory from './components/SalesByCategory';
import UserGrowthChart from './components/UserGrowthChart';
import TrafficSources from './components/TrafficSources';
import { stats } from './data/dashboard';

export default function App() {
  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 overflow-y-auto px-6 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
            {stats.map((stat) => (
              <StatCard key={stat.id} {...stat} />
            ))}
          </div>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            <RevenueLineChart />
            <SalesByCategory />
            <UserGrowthChart />
            <TrafficSources />
          </div>
        </main>
      </div>
    </div>
  );
}
