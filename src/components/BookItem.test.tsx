import { describe, it, expect } from 'vitest';
import { render, screen } from '../test-utils';
import userEvent from '@testing-library/user-event';
import { BookItem } from './BookItem';
import type { Book } from '../types/Book';

describe('BookItem', () => {
  const mockBook: Book = {
    id: '1',
    title: 'Test Book',
    description: 'This is a test description',
    imageUrl: 'https://example.com/image.jpg',
  };

  it('renders book title correctly', () => {
    render(<BookItem book={mockBook} />);
    expect(screen.getByText('Test Book')).toBeInTheDocument();
  });

  it('renders book description initially visible', () => {
    render(<BookItem book={mockBook} />);
    expect(screen.getByText('This is a test description')).toBeInTheDocument();
  });

  it('toggles description visibility when button is clicked', async () => {
    const user = userEvent.setup();
    render(<BookItem book={mockBook} />);

    const toggleButton = screen.getByRole('button', { name: /hide description/i });
    expect(screen.getByText('This is a test description')).toBeInTheDocument();

    await user.click(toggleButton);
    expect(screen.queryByText('This is a test description')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /show description/i })).toBeInTheDocument();

    await user.click(toggleButton);
    expect(screen.getByText('This is a test description')).toBeInTheDocument();
  });

  it('renders placeholder image when imageUrl is not provided', () => {
    const bookWithoutImage: Book = {
      ...mockBook,
      imageUrl: undefined,
    };
    render(<BookItem book={bookWithoutImage} />);

    const image = screen.getByRole('img');
    expect(image).toHaveAttribute('src', expect.stringContaining('placeholder'));
    expect(image).toHaveAttribute('alt', 'Book cover not available');
  });

  it('has proper ARIA attributes for accessibility', () => {
    render(<BookItem book={mockBook} />);

    const article = screen.getByRole('article');
    expect(article).toHaveAttribute('aria-labelledby', `book-title-${mockBook.id}`);

    const toggleButton = screen.getByRole('button');
    expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
    expect(toggleButton).toHaveAttribute('aria-controls', `book-description-${mockBook.id}`);
  });

  it('updates aria-expanded when description is toggled', async () => {
    const user = userEvent.setup();
    render(<BookItem book={mockBook} />);

    const toggleButton = screen.getByRole('button');
    expect(toggleButton).toHaveAttribute('aria-expanded', 'true');

    await user.click(toggleButton);
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
  });
});
