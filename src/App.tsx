import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import { BookList } from './components/BookList';
import { getMockBooks } from './mockData';
import './i18n/config';
import './App.css';

function App() {
  const { i18n } = useTranslation();

  const mockBooks = useMemo(() => {
    return getMockBooks();
  }, [i18n.language]);

  return (
    <div className="app">
      <BookList booksProvided={mockBooks} />
    </div>
  );
}

export default App;
