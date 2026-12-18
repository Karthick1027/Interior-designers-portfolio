import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import { getAnalytics, isSupported } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-analytics.js';

const firebaseConfig = {
  apiKey: 'AIzaSyCsCd_ahHKIwKfeoGXCYQlGhqbT1Kq_vVw',
  authDomain: 'sk-interior-designers.firebaseapp.com',
  projectId: 'sk-interior-designers',
  storageBucket: 'sk-interior-designers.firebasestorage.app',
  messagingSenderId: '176062301739',
  appId: '1:176062301739:web:dd6428f48a8fca4a268c6e',
  measurementId: 'G-K31LTMG7YS'
};

try {
  if (await isSupported()) getAnalytics(initializeApp(firebaseConfig));
} catch (error) {
  console.warn('Firebase Analytics could not initialize.', error);
}
