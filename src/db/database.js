import Dexie from 'dexie';

// Create a new database
const db = new Dexie('MicroLendingDB');

// Define the structure (like a table)
db.version(1).stores({
  loans: '++id, borrowerName, amount, purpose, status, synced',
  mediaBlobs: '++id, loanId, blob'
});

export default db;


