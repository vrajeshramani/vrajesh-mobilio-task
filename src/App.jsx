import React, { useEffect, useState } from 'react';
import { useUsers } from './hooks/useUsers';
import DataTable from './components/DataTable';
import Loader from './components/Loader';
import LoginPage from './components/LoginPage';
import ErrorBoundary from './components/ErrorBoundary';
import './index.css';

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    try {
      return !!localStorage.getItem("auth_token");
    } catch {
      return false;
    }
  });

  const { users, loading, error } = useUsers(isAuthenticated);

  useEffect(() => {
    document.title = isAuthenticated
      ? "User Directory"
      : "Login | User Directory";
  }, [isAuthenticated]);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem("auth_token");
    } catch (err) {
      console.warn("Failed to remove auth token:", err);
      // Still proceed with logout even if localStorage fails
    }
    setIsAuthenticated(false);
  };

  return (
    <ErrorBoundary>
      <div className="app">
        {!isAuthenticated ? (
          <>
            <header className="app-header">
              <h1>User Directory</h1>
              <p>Please sign in to view the table.</p>
            </header>
            <main>
              <LoginPage onLoginSuccess={handleLoginSuccess} />
            </main>
          </>
        ) : (
          <>
            <header className="app-header app-header-auth">
              <div>
                <h1>User Directory</h1>
                <p>Dynamic table with search, sort, pagination & modal</p>
              </div>
              <button type="button" className="logout-button" onClick={handleLogout}>
                Logout
              </button>
            </header>
            <main>
              {loading && (
                <div className="status-message">
                  <Loader size="sm" variant="inline" label="Loading users..." />
                </div>
              )}
              {!loading && error && (
                <div className="status-message error">
                  {error?.message || "Failed to load users. Please try again."}
                </div>
              )}
              {!loading && !error && <DataTable users={users} />}
            </main>
          </>
        )}
      </div>
    </ErrorBoundary>
  );
}

export default App;
