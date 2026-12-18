import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import { getFirestore, doc, onSnapshot, updateDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';
import { firebaseConfig } from './firebase-config.js';

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const liveRef = doc(db, 'dashboard', 'live');
const status = (label, online) => {
  const el = document.querySelector('.env-pill');
  if (!el) return;
  el.innerHTML = `<i></i> ${label}`;
  el.style.color = online ? '#16875e' : '#a96b24';
  el.style.background = online ? '#eef8f3' : '#fff4dc';
};

// Provision Firestore and publish dashboard/live to enable data updates.
// Expected optional fields: fillRate, backordersAvoided, incrementalCostLakh,
// recoveryDays, updatedAt, chartLabels, coordinatedFill, reorderFill, agentStatus.
window.prabandhanaFirebase = {
  updateApproval: async (decision) => {
    await updateDoc(liveRef, { approval: decision, approvalUpdatedAt: serverTimestamp() });
  }
};

onSnapshot(liveRef, (snapshot) => {
  if (!snapshot.exists()) {
    status('FIREBASE · WAITING FOR DATA', false);
    window.dispatchEvent(new CustomEvent('prabandhana-live-status', { detail: { online: true, populated: false } }));
    return;
  }
  const data = snapshot.data();
  window.dispatchEvent(new CustomEvent('prabandhana-live-data', { detail: data }));
  window.dispatchEvent(new CustomEvent('prabandhana-live-status', { detail: { online: true, populated: true, updatedAt: data.updatedAt?.toDate?.() } }));
  status('FIREBASE · LIVE', true);
}, (error) => {
  console.warn('Firebase live listener unavailable:', error.code || error.message);
  status('DEMO · OFFLINE', false);
  window.dispatchEvent(new CustomEvent('prabandhana-live-status', { detail: { online: false, error: error.code || 'connection-error' } }));
});
