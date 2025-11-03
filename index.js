// index.js

import { initializeApp } from './AppLogic.js';
import { initializeUI } from './DOMHandler.js';

// 1. Initialize data (loads from storage or creates default 'Inbox')
initializeApp(); 

// 2. Initialize UI (reads data and renders elements)
initializeUI();