import {RecoveryBoundary} from './RecoveryBoundary';
import {createRoot} from 'react-dom/client';
import {App} from './App';
import './styles.css';
import './mobile-rebirth.css';
createRoot(document.getElementById('root')!).render(<RecoveryBoundary scope="app"><App/></RecoveryBoundary>);
