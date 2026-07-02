import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './AppContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Breadcrumbs } from './components/Breadcrumbs';

// Page imports
import { Home } from './pages/Home';
import { Categories } from './pages/Categories';
import { CategoryDetail } from './pages/CategoryDetail';
import { CompanyProfile } from './pages/CompanyProfile';
import { Compare } from './pages/Compare';
import { Rankings } from './pages/Rankings';
import { Badges } from './pages/Badges';
import { Pricing } from './pages/Pricing';
import { Dashboard } from './pages/Dashboard';
import { AdminPanel } from './pages/Admin';
import { AddCompany } from './pages/AddCompany';
import { StaticPages } from './pages/StaticPages';
import { Resources } from './pages/Resources';

function AppContent() {
  const { categories, companies, rankings, blogPosts } = useApp();

  // Sync state with location.hash to support native browser forward/back history in iframe sandboxes
  const [currentHash, setCurrentHash] = useState(window.location.hash || '#home');
  const [compareList, setCompareList] = useState<string[]>([]); // Share selected compare checklist globally

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash || '#home');
      window.scrollTo(0, 0); // Always snap back to top on transitions
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Helper setter that updates the hash
  const setView = (view: string) => {
    window.location.hash = `#${view}`;
  };

  // Parse routing hierarchy from current hash (e.g., #company/asiapayroll -> route: company, param: asiapayroll)
  const routeState = React.useMemo(() => {
    const cleaned = currentHash.replace(/^#/, '');
    const parts = cleaned.split('/');
    const root = parts[0] || 'home';
    const subRoute = parts[1];
    const detailParam = parts[2];

    return { root, subRoute, detailParam };
  }, [currentHash]);

  // Construct dynamic breadcrumbs levels
  const breadcrumbLevels = React.useMemo(() => {
    const { root, subRoute, detailParam } = routeState;
    if (root === 'home') return [];

    const levels: { name: string; view?: string }[] = [];

    switch (root) {
      case 'categories':
        levels.push({ name: 'Categories', view: 'categories' });
        break;

      case 'category':
        levels.push({ name: 'Categories', view: 'categories' });
        if (subRoute) {
          const category = categories.find(c => c.slug === subRoute);
          levels.push({ 
            name: category ? category.name : subRoute, 
            view: `category/${subRoute}` 
          });
        }
        break;

      case 'company':
        levels.push({ name: 'Directory', view: 'categories' });
        if (subRoute) {
          const company = companies.find(co => co.slug === subRoute);
          levels.push({ 
            name: company ? company.name : subRoute, 
            view: `company/${subRoute}` 
          });
        }
        break;

      case 'compare':
        levels.push({ name: 'Compare Tools', view: 'compare' });
        if (subRoute && subRoute.includes('-vs-')) {
          const [slugA, slugB] = subRoute.split('-vs-');
          const companyA = companies.find(co => co.slug === slugA);
          const companyB = companies.find(co => co.slug === slugB);
          const nameA = companyA ? companyA.name : slugA;
          const nameB = companyB ? companyB.name : slugB;
          levels.push({ 
            name: `${nameA} vs ${nameB}`, 
            view: `compare/${subRoute}` 
          });
        }
        break;

      case 'rankings':
        levels.push({ name: 'Rankings', view: 'rankings' });
        if (subRoute) {
          const ranking = rankings.find(r => r.slug === subRoute);
          levels.push({ 
            name: ranking ? ranking.title : subRoute, 
            view: `rankings/${subRoute}` 
          });
        }
        break;

      case 'badges':
        levels.push({ name: 'Trust Badges', view: 'badges' });
        if (subRoute === 'verify' && detailParam) {
          levels.push({ name: 'Verify', view: 'badges' });
          levels.push({ name: `Certificate ${detailParam}`, view: `badges/verify/${detailParam}` });
        }
        break;

      case 'resources':
        levels.push({ name: 'Resources', view: 'resources' });
        if (subRoute) {
          const post = blogPosts.find(p => p.slug === subRoute);
          levels.push({ 
            name: post ? post.title : subRoute, 
            view: `resources/${subRoute}` 
          });
        }
        break;

      case 'pricing':
        levels.push({ name: 'Pricing Plans', view: 'pricing' });
        break;

      case 'dashboard':
        levels.push({ name: 'Vendor Dashboard', view: 'dashboard' });
        break;

      case 'admin':
        levels.push({ name: 'Super Admin Control', view: 'admin' });
        break;

      case 'add-company':
        levels.push({ name: 'Add Your Company', view: 'add-company' });
        break;

      case 'about':
        levels.push({ name: 'About HR Index', view: 'about' });
        break;

      case 'contact':
        levels.push({ name: 'Contact Support', view: 'contact' });
        break;

      case 'claim':
        levels.push({ name: 'Claim Profile', view: 'claim' });
        break;

      case 'terms':
        levels.push({ name: 'Terms of Service', view: 'terms' });
        break;

      case 'privacy':
        levels.push({ name: 'Privacy Policy', view: 'privacy' });
        break;

      case 'reviews-policy':
        levels.push({ name: 'Trust & Reviews Policy', view: 'reviews-policy' });
        break;

      default:
        levels.push({ name: root, view: root });
    }

    return levels;
  }, [routeState, categories, companies, rankings, blogPosts]);

  // Render match page
  const renderPage = () => {
    const { root, subRoute, detailParam } = routeState;

    switch (root) {
      case 'home':
        return <Home setView={setView} />;

      case 'categories':
        return <Categories setView={setView} />;

      case 'category':
        if (subRoute) {
          return (
            <CategoryDetail 
              categorySlug={subRoute} 
              setView={setView} 
              compareList={compareList}
              setCompareList={setCompareList}
            />
          );
        }
        return <Categories setView={setView} />;

      case 'company':
        if (subRoute) {
          return (
            <CompanyProfile 
              companySlug={subRoute} 
              setView={setView} 
              compareList={compareList}
              setCompareList={setCompareList}
            />
          );
        }
        return <Categories setView={setView} />;

      case 'compare':
        if (subRoute && subRoute.includes('-vs-')) {
          const [slugA, slugB] = subRoute.split('-vs-');
          return <Compare initialSlugA={slugA} initialSlugB={slugB} setView={setView} />;
        }
        return <Compare setView={setView} />;

      case 'rankings':
        return <Rankings initialSlug={subRoute} setView={setView} />;

      case 'badges':
        if (subRoute === 'verify' && detailParam) {
          return <Badges initialCode={detailParam} setView={setView} />;
        }
        return <Badges setView={setView} />;

      case 'resources':
        return <Resources initialSlug={subRoute} setView={setView} />;

      case 'pricing':
        return <Pricing setView={setView} />;

      case 'dashboard':
        return <Dashboard setView={setView} />;

      case 'admin':
        return <AdminPanel setView={setView} />;

      case 'add-company':
        return <AddCompany setView={setView} />;

      // Static and supporting legal / contact / claims views
      case 'about':
      case 'contact':
      case 'claim':
      case 'terms':
      case 'privacy':
      case 'reviews-policy':
        return <StaticPages pageName={root} setView={setView} />;

      default:
        return <Home setView={setView} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased flex flex-col justify-between selection:bg-indigo-100 selection:text-indigo-900">
      <Header setView={setView} currentView={routeState.root} />
      
      <main className="flex-1 pb-16">
        {breadcrumbLevels.length > 0 && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
            <Breadcrumbs levels={breadcrumbLevels} setView={setView} />
          </div>
        )}
        {renderPage()}
      </main>

      <Footer setView={setView} />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
