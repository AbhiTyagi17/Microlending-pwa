// src/services/sync.js
import axios from 'axios';

const API_BASE = 'https://api.example.com';

export async function uploadLoan(loan, token) {
  const url = `${API_BASE}/createLoan`;
  const headers = token ? { Authorization: `Bearer ${token}` } : {};
  // Use fetch so the browser's Service Worker sees the request as a POST (axios works too)
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(loan),
    credentials: 'same-origin'
  });
  return res;
}

// src/services/sync.js (or where you keep API helpers)
export async function postLoan(apiUrl, loanObj, token) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${apiUrl}/createLoan`, {
    method: 'POST',
    headers,
    body: JSON.stringify(loanObj),
    credentials: 'include'
  });

  return res;
}
