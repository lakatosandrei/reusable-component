# Reusable Book List Component

React component for displaying and managing a collection of books, built with modern development practices and accessibility in mind.

## Features

- **Internationalization (i18n)**: Full support for multiple languages using react-i18next
  - English, Spanish (Español), and French (Français) translations
  - Real-time language switching via dropdown selector
  - All UI text and book content fully translated
- **Reusable Component Design**: Clean separation of concerns with `BookList` and `BookItem` components
- **Dynamic State Management**: Add new books dynamically with automatic list updates
- **Toggle Functionality**: Show/hide book descriptions with accessible controls
- **Image Handling**: Graceful fallback to placeholder images for missing or invalid URLs
- **Accessibility**: WCAG compliant with proper ARIA attributes and keyboard navigation
- **TypeScript**: Full type safety throughout the application
- **Responsive Design**: Mobile-friendly layout that adapts to different screen sizes
- **Testing**: Comprehensive test coverage with Vitest and React Testing Library

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Running the Application

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Running Tests

```bash
# Run tests once
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with UI
npm run test:ui
```

### Building for Production

```bash
npm run build
```

## Component API

### BookList

The main container component that manages the list of books.

**Props:**
- `initialBooks?: Book[]` - Optional array of books to display initially

**Example:**
```tsx
import { BookList } from './components/BookList';

const books = [
  {
    id: '1',
    title: 'Example Book',
    description: 'An example description',
    imageUrl: 'https://example.com/image.jpg'
  }
];

<BookList initialBooks={books} />
```

### BookItem

A reusable component that displays individual book information.

**Props:**
- `book: Book` - Book object with the following structure:
  - `id: string` - Unique identifier
  - `title: string` - Book title
  - `description: string` - Book description
  - `imageUrl?: string` - Optional image URL

### LanguageSwitcher

A dropdown component for changing the application language.

**Features:**
- Supports English, Spanish, and French
- Accessible with proper ARIA labels
- Persists language selection via i18next
- Automatically updates all translated content

## Accessibility Features

- Semantic HTML with proper ARIA attributes
- Keyboard navigation support
- Screen reader friendly labels and descriptions
- Focus indicators for interactive elements
- `aria-expanded` and `aria-controls` for toggle functionality
- Descriptive alt text for images

## Internationalization

The application uses **react-i18next** for comprehensive internationalization support.

### Supported Languages

- **English** (en) - Default
- **Spanish** (es) - Español
- **French** (fr) - Français

### Adding New Languages

1. Create a new JSON file in `src/i18n/locales/` (e.g., `de.json`)
2. Copy the structure from `en.json` and translate all strings
3. Import and add the new locale to `src/i18n/config.ts`:

```typescript
import de from './locales/de.json';

const resources = {
  en: { translation: en },
  es: { translation: es },
  fr: { translation: fr },
  de: { translation: de }, // Add new language
};
```

4. Add the language option to `src/components/LanguageSwitcher.tsx`:

```typescript
const languages = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español' },
  { code: 'fr', name: 'Français' },
  { code: 'de', name: 'Deutsch' }, // Add new language
];
```

### Using Translations in Components

```typescript
import { useTranslation } from 'react-i18next';

function MyComponent() {
  const { t } = useTranslation();

  return <h1>{t('myKey.title')}</h1>;
}
```

## Technology Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **react-i18next** - Internationalization framework
- **i18next** - Translation library
- **Vite** - Build tool and dev server
- **Vitest** - Unit testing framework
- **React Testing Library** - Component testing utilities
- **CSS3** - Styling with modern features

## Project Structure

```
src/
├── components/
│   ├── BookList.tsx               # Main list container
│   ├── BookList.css               # List styles
│   ├── BookList.test.tsx          # List tests
│   ├── BookItem.tsx               # Individual book display
│   ├── BookItem.css               # Item styles
│   ├── BookItem.test.tsx          # Item tests
│   ├── LanguageSwitcher.tsx       # Language selector
│   ├── LanguageSwitcher.css       # Language selector styles
│   └── LanguageSwitcher.test.tsx  # Language selector tests
├── i18n/
│   ├── config.ts                  # i18next configuration
│   └── locales/
│       ├── en.json                # English translations
│       ├── es.json                # Spanish translations
│       └── fr.json                # French translations
├── types/
│   └── Book.ts                    # TypeScript interfaces
├── mockData.ts                    # Sample book data
├── test-utils.tsx                 # Testing utilities with i18n
├── App.tsx                        # Root component
├── App.css                        # Global styles
├── main.tsx                       # Application entry point
└── setupTests.ts                  # Test configuration
```

## Development Practices

- **Type Safety**: Full TypeScript coverage with strict mode enabled
- **Component Reusability**: Props-based architecture for maximum flexibility
- **Error Handling**: Graceful handling of missing data and failed image loads
- **Testing**: Unit tests covering key functionality and accessibility
- **Code Quality**: Clean, readable code following React best practices
- **Performance**: Image lazy loading and efficient state management
- **Accessibility**: WCAG 2.1 AA compliance
