import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Roadmap from './pages/Roadmap';
import AddLearning from './pages/AddLearning';
import MyLearning from './pages/MyLearning';
import LearningDetails from './pages/LearningDetails';
import Settings from './pages/Settings';

export default function App() {
  return (
    <div className="flex min-h-screen bg-canvas font-body text-ink">
      <Sidebar />
      <main className="flex-1 px-4 pb-24 pt-6 sm:px-6 lg:px-10 lg:pb-10 lg:pt-8">
        <div className="mx-auto w-full max-w-6xl">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/roadmap" element={<Roadmap />} />
            <Route path="/add" element={<AddLearning />} />
            <Route path="/learning" element={<MyLearning />} />
            <Route path="/learning/:id" element={<LearningDetails />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
