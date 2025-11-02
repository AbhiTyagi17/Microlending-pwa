import React, { useEffect } from 'react';
import './App.css';
import LoanForm from './pages/LoanForm';
import db from './db/database';

function App() {
  useEffect(() => {
    // When internet comes back
    window.addEventListener('online', handleSync);
    return () => window.removeEventListener('online', handleSync);
  }, []);

  const handleSync = async () => {
    console.log('📶 Back online — syncing data...');
    const unsyncedLoans = await db.loans.toArray();

    for (const loan of unsyncedLoans) {
      try {
        // Mock API call — replace with your Flask or Node endpoint
        const res = await fetch('https://your-server.com/api/loans', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(loan),
        });

        if (res.ok) {
          // If sync successful, delete from IndexedDB
          await db.loans.delete(loan.id);
          console.log(`✅ Synced loan ${loan.id}`);
        } else {
          console.warn(`⚠️ Failed to sync loan ${loan.id}`);
        }
      } catch (error) {
        console.error('❌ Sync error:', error);
      }
    }
  };

  return (
    <div className="App">
      <h1>SmartLoan App</h1>
      <p>Offline-first micro-lending platform</p>
      <LoanForm />
    </div>
  );
}

export default App;

/*

function App() {
  useEffect(() => {
    // Function to sync data
    const syncLoans = async () => {
      const unsyncedLoans = await db.loans.where('synced').equals(false).toArray();

      for (const loan of unsyncedLoans) {
        try {
          // Example: Send to backend (adjust your API endpoint)
          const response = await fetch('http://localhost:5000/api/loans', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(loan),
          });

          if (response.ok) {
            await db.loans.update(loan.id, { synced: true });
            console.log(`Loan ID ${loan.id} synced successfully`);
          }
        } catch (error) {
          console.log('Sync failed for loan ID:', loan.id);
        }
      }
    };

    // Run when online
    window.addEventListener('online', syncLoans);

    // Optional: try to sync on app start
    syncLoans();

    return () => window.removeEventListener('online', syncLoans);
  }, []);

  return (
    <div>
      <h1>MicroLending App</h1>
      <p>Offline loans will sync automatically when online!</p>
    </div>
  );
}

*/