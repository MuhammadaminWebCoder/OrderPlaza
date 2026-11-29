import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import Maket from './components/Maket.jsx';
import './styles/site.css';

// ?maket: the 3D maket alone in its own window (opened from the maket's ↗ button), everything else left out
const solo = /[?&]maket\b/.test(location.search);
if (solo) { document.body.classList.add('maket-solo'); document.title = 'Order Plaza — 3D maket'; }
createRoot(document.getElementById('root')).render(solo ? <Maket solo /> : <App />);
