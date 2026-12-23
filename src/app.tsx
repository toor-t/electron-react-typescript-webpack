import { createRoot } from 'react-dom/client';
import Application from './Application';
import './app.css';

const mainElement = document.createElement('div');
document.body.appendChild(mainElement);
const root = createRoot(mainElement);
root.render(<Application />);

if (module.hot) {
 module.hot.accept('./Application', () => {
  import('./Application').then(({ default: Component }) => root.render(<Component />));
 });
}
