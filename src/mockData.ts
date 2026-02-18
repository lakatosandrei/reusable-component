import i18n from './i18n/config';
import type { Book } from './types/Book';

export const getMockBooks = (): Book[] => {
  const t = i18n.t.bind(i18n);

  return [
    {
      id: '1',
      title: t('books.theGreatGatsby.title'),
      description: t('books.theGreatGatsby.description'),
      imageUrl: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=150&h=200&fit=crop',
    },
    {
      id: '2',
      title: t('books.toKillAMockingbird.title'),
      description: t('books.toKillAMockingbird.description'),
      imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=150&h=200&fit=crop',
    },
    {
      id: '3',
      title: t('books.1984.title'),
      description: t('books.1984.description'),
      imageUrl: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=150&h=200&fit=crop',
    },
    {
      id: '4',
      title: t('books.prideAndPrejudice.title'),
      description: t('books.prideAndPrejudice.description'),
    },
    {
      id: '5',
      title: t('books.theCatcherInTheRye.title'),
      description: t('books.theCatcherInTheRye.description'),
      imageUrl: 'invalid-url-to-test-error-handling',
    },
  ];
};
