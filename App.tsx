import React from 'react';
import { HashRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import DisclaimerBanner from './components/DisclaimerBanner';
import ChatWidget from './components/ChatWidget';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import AdminDashboard from './pages/AdminDashboard';
import { PATHS } from './constants';

const Layout: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen font-sans">
      <DisclaimerBanner />
      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path={PATHS.ABOUT} element={<About />} />
          <Route path={PATHS.SERVICES} element={<Services />} />
          <Route path={PATHS.CONTACT} element={<Contact />} />
          <Route path={PATHS.BLOG} element={<Blog />} />
          <Route path="/blog/:slug" element={<Blog />} /> {/* Handle individual post routes generically for this demo */}
          <Route path={PATHS.ADMIN} element={<AdminDashboard />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;