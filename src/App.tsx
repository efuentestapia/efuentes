import React, { lazy, Suspense } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import LoadingSpinner from './components/LoadingSpinner';
import SyncStatus from './components/SyncStatus'; // Import SyncStatus component

const Home = lazy(() => import('./pages/Home'));
const BibleReader = lazy(() => import('./pages/BibleReader'));
const Exegesis = lazy(() => import('./pages/Exegesis'));

const App: React.FC = () => {
  return (
    <Router>
      <ErrorBoundary FallbackComponent={ErrorFallback}>
        <Header />
        <Suspense fallback={<LoadingSpinner />}>
          <Switch>
            <Route exact path="/" component={Home} />
            <Route path="/bible" component={BibleReader} />
            <Route path="/exegesis" component={Exegesis} />
          </Switch>
        </Suspense>
        <SyncStatus /> {/* Add SyncStatus component */}
        <Footer />
      </ErrorBoundary>
    </Router>
  );
};

const ErrorFallback: React.FC<{ error: Error }> = ({ error }) => {
  return (
    <div role="alert">
      <h2>Oops! Something went wrong:</h2>
      <pre style={{ color: 'red' }}>{error.message}</pre>
    </div>
  );
};

export default App;

