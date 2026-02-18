import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Book } from '../types/Book';
import './BookItem.css';

interface BookItemProps {
  book: Book;
}

const PLACEHOLDER_IMAGE = 'https://via.placeholder.com/150x200/4A5568/FFFFFF?text=No+Image';

export const BookItem = ({ book }: BookItemProps) => {
  const { t } = useTranslation();
  const [isDescriptionVisible, setIsDescriptionVisible] = useState(true);
  const [imageError, setImageError] = useState(false);

  const handleToggleDescription = () => {
    setIsDescriptionVisible((prev) => !prev);
  };

  const handleImageError = () => {
    setImageError(true);
  };

  const imageUrl = imageError || !book.imageUrl ? PLACEHOLDER_IMAGE : book.imageUrl;
  const buttonLabel = isDescriptionVisible ? t('bookItem.hideDescription') : t('bookItem.showDescription');

  return (
    <article className="book-item" aria-labelledby={`book-title-${book.id}`}>
      <div className="book-item__image-container">
        <img
          src={imageUrl}
          alt={book.imageUrl && !imageError ? t('bookItem.imageAlt', { title: book.title }) : t('bookItem.imageAltUnavailable')}
          className="book-item__image"
          onError={handleImageError}
          loading="lazy"
        />
      </div>

      <div className="book-item__content">
        <h2 id={`book-title-${book.id}`} className="book-item__title">
          {book.title}
        </h2>

        <button
          onClick={handleToggleDescription}
          className="book-item__toggle"
          aria-expanded={isDescriptionVisible}
          aria-controls={`book-description-${book.id}`}
        >
          {buttonLabel}
        </button>

        {isDescriptionVisible && (
          <div
            id={`book-description-${book.id}`}
            className="book-item__description"
            role="region"
            aria-label={t('bookItem.descriptionAriaLabel')}
          >
            {book.description}
          </div>
        )}
      </div>
    </article>
  );
};
