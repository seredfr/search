import { Provider } from 'react-redux';
import { store } from './store/store';
import './App.css';
import Search from './components/Search';

function App() {
  return (
    <Provider store={store}>
      <div className="app">
        <Search />
      </div>
    </Provider>
  );
}

export default App;