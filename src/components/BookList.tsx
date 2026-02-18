import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BookItem } from './BookItem';
import { LanguageSwitcher } from './LanguageSwitcher';
import type { Book } from '../types/Book';
import './BookList.css';

interface BookListProps {
  booksProvided?: Book[];
}

const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const BookList = ({ booksProvided = [] }: BookListProps) => {
  const { t } = useTranslation();
  const [books, setBooks] = useState<Book[]>(booksProvided);
  const [bookCount, setBookCount] = useState(booksProvided.length + 1);

  useEffect(() => {
    setBooks(currentBooks => {
      const booksMap = booksProvided.reduce((obj, book) => {
        obj[book.id] = book;
        return obj;
      }, {} as Record<string, Book>);
      const newList = [...booksProvided, ...currentBooks.filter(book => !booksMap[book.id])];

      setBookCount(newList.length);
      return newList;
    });
  }, [booksProvided]);

  const handleAddBook = () => {
    const newBook: Book = {
      id: generateId(),
      title: t('bookItem.newBookTitle', { count: bookCount }),
      description: t('bookItem.newBookDescription', { count: bookCount }),
      imageUrl: undefined,
    };
    setBooks((prevBooks) => [...prevBooks, newBook]);
    setBookCount((prev) => prev + 1);
  };

  return (
    <div className="book-list-container">
      <header className="book-list__header">
        <div className="book-list__header-content">
          <h1 className="book-list__title">{t('bookCollection.title')}</h1>
          <LanguageSwitcher />
        </div>
        <button
          onClick={handleAddBook}
          className="book-list__add-button"
          aria-label={t('bookCollection.addButtonAriaLabel')}
        >
          + {t('bookCollection.addButton')}
        </button>
      </header>

      {books.length === 0 ? (
        <div className="book-list__empty" role="status">
          <p>{t('bookCollection.emptyState')}</p>
        </div>
      ) : (
        <div className="book-list" role="list" aria-label={t('bookCollection.listAriaLabel')}>
          {books.map((book) => (
            <div key={book.id} role="listitem">
              <BookItem book={book} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
