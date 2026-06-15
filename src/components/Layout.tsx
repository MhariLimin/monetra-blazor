import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function Layout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <main className="ml-[240px] min-h-screen transition-all duration-200">
        <Outlet />
      </main>
    </div>
  );
}
