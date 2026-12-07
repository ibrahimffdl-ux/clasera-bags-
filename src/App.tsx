/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { StoreProvider } from './context/StoreContext.tsx';
import { ScrollToTop } from './components/ScrollToTop.tsx';
import { PageLoader } from './components/PageLoader.tsx';
import { Navbar } from './components/Navbar.tsx';
import { Footer } from './components/Footer.tsx';
import { CartDrawer } from './components/CartDrawer.tsx';
import { WishlistDrawer } from './components/WishlistDrawer.tsx';
import { QuickViewModal } from './components/QuickViewModal.tsx';
import { WhatsAppFAB } from './components/WhatsAppFAB.tsx';
import { MobileBottomBar } from './components/MobileBottomBar.tsx';
import { Toast } from './components/Toast.tsx';

// Pages
import { Home } from './pages/Home.tsx';
import { Collection } from './pages/Collection.tsx';
import { ProductDetail } from './pages/ProductDetail.tsx';
import { About } from './pages/About.tsx';
import { Wholesale } from './pages/Wholesale.tsx';
import { Contact } from './pages/Contact.tsx';
import { Policies } from './pages/Policies.tsx';
import { NotFound } from './pages/NotFound.tsx';

/**
 * AnimatedRoutes wraps the route transitions with a subtle, luxury fade-in-up animation
 */
function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="flex-1 w-full"
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/wholesale" element={<Wholesale />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/policies" element={<Policies />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <HashRouter>
        <ScrollToTop />
        <PageLoader />
        
        <div className="min-h-screen flex flex-col bg-[#F8F5F0] text-[#1C1C1C]">
          <Navbar />

          <main className="flex-1 flex flex-col">
            <AnimatedRoutes />
          </main>

          <Footer />

          {/* Interactive Global Drawers & Modals */}
          <CartDrawer />
          <WishlistDrawer />
          <QuickViewModal />
          <WhatsAppFAB />
          <MobileBottomBar />
          <Toast />
        </div>
      </HashRouter>
    </StoreProvider>
  );
}
