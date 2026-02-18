import { describe, it, expect } from 'vitest';
import { render, screen } from '../test-utils';
import userEvent from '@testing-library/user-event';
import { LanguageSwitcher } from './LanguageSwitcher';

describe('LanguageSwitcher', () => {
  it('renders language selector with label', () => {
    render(<LanguageSwitcher />);
    expect(screen.getByLabelText(/language/i)).toBeInTheDocument();
  });

  it('displays all available languages', () => {
    render(<LanguageSwitcher />);
    const select = screen.getByRole('combobox');
    const options = select.querySelectorAll('option');

    expect(options).toHaveLength(3);
    expect(options[0]).toHaveTextContent('English');
    expect(options[1]).toHaveTextContent('Español');
    expect(options[2]).toHaveTextContent('Français');
  });

  it('starts with English as default language', () => {
    render(<LanguageSwitcher />);
    const select = screen.getByRole('combobox') as HTMLSelectElement;
    expect(select.value).toBe('en');
  });

  it('changes language when user selects a different option', async () => {
    const user = userEvent.setup();
    render(<LanguageSwitcher />);

    const select = screen.getByRole('combobox');
    await user.selectOptions(select, 'es');

    expect((select as HTMLSelectElement).value).toBe('es');
  });

  it('has proper accessibility attributes', () => {
    render(<LanguageSwitcher />);
    const select = screen.getByRole('combobox');

    expect(select).toHaveAttribute('aria-label');
    expect(select).toHaveAttribute('id', 'language-select');
  });
});
