import { describe, it, expect } from 'vitest';
import { render, screen } from '../test-utils';
import userEvent from '@testing-library/user-event';
import { BookList } from './BookList';
import type { Book } from '../types/Book';

describe('BookList', () => {
  const mockBooks: Book[] = [
    {
      id: '1',
      title: 'Book One',
      description: 'Description one',
    },
    {
      id: '2',
      title: 'Book Two',
      description: 'Description two',
    },
  ];

  it('renders empty state when no books are provided', () => {
    render(<BookList />);
    expect(screen.getByText(/no books in the collection yet/i)).toBeInTheDocument();
  });

  it('renders all provided books', () => {
    render(<BookList initialBooks={mockBooks} />);
    expect(screen.getByText('Book One')).toBeInTheDocument();
    expect(screen.getByText('Book Two')).toBeInTheDocument();
  });

  it('adds a new book when add button is clicked', async () => {
    const user = userEvent.setup();
    render(<BookList initialBooks={mockBooks} />);

    const addButton = screen.getByRole('button', { name: /add a new book/i });
    await user.click(addButton);

    expect(screen.getByRole('heading', { name: /New Book 3/i })).toBeInTheDocument();
  });

  it('increments book count with each addition', async () => {
    const user = userEvent.setup();
    render(<BookList />);

    const addButton = screen.getByRole('button', { name: /add a new book/i });

    await user.click(addButton);
    expect(screen.getByRole('heading', { name: /New Book 1/i })).toBeInTheDocument();

    await user.click(addButton);
    expect(screen.getByRole('heading', { name: /New Book 2/i })).toBeInTheDocument();
  });

  it('has proper accessibility attributes', () => {
    render(<BookList initialBooks={mockBooks} />);

    const list = screen.getByRole('list', { name: /book collection/i });
    expect(list).toBeInTheDocument();

    const addButton = screen.getByRole('button', { name: /add a new book/i });
    expect(addButton).toBeInTheDocument();
  });
});
