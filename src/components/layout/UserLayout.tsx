import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

/**
 * Common layout for all user-facing pages.
 */
export const UserLayout = () => {
  return (
    <div className="min-h-screen text-zinc-100 flex flex-col">
      <Navbar />
      <main className="flex-grow my-48">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
