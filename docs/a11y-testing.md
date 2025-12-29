# Accessibility Testing Guide

This document describes the accessibility testing setup and approach for the Burger Score Web application.

## Overview

We use automated accessibility testing to ensure WCAG 2.1 AA compliance across all components. This complements our manual accessibility review and ensures consistent quality.

## Tools

### axe-core

- Core accessibility testing engine
- Used directly with Vitest for automated accessibility checks
- Provides comprehensive WCAG 2.1 AA compliance testing

### @axe-core/react

- React-specific accessibility testing
- Can be used for runtime accessibility checks (optional)

## Test Structure

Accessibility tests are organized alongside component tests with the `.a11y.test.tsx` suffix:

```
src/components/
├── Header/
│   ├── Header.tsx
│   ├── Header.test.tsx          # Functional tests
│   └── Header.a11y.test.tsx     # Accessibility tests
```

## Writing Accessibility Tests

### Basic Test Pattern

```tsx
import { describe, it } from 'vitest';
import { testA11y } from '@/test/a11y-helpers';
import { MyComponent } from './MyComponent';

describe('MyComponent Accessibility', () => {
  it('should have no accessibility violations', async () => {
    await testA11y(<MyComponent />);
  });
});
```

### Testing Specific Accessibility Features

```tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MyComponent } from './MyComponent';

describe('MyComponent Accessibility', () => {
  it('should have proper ARIA labels', () => {
    render(<MyComponent />);

    const button = screen.getByRole('button', { name: /submit/i });
    expect(button).toHaveAttribute('aria-label', 'Submit form');
  });

  it('should have semantic HTML', () => {
    const { container } = render(<MyComponent />);

    const article = container.querySelector('article');
    expect(article).toBeInTheDocument();
  });
});
```

## Test Coverage

### Components with Accessibility Tests

- ✅ **Header**: Navigation landmarks, ARIA labels, link accessibility
- ✅ **ScoreInput**: Form labels, button groups, keyboard navigation
- ✅ **ScoreDisplay**: ARIA labels, semantic structure, color contrast
- ✅ **ImageUpload**: File input labels, image alt text, remove button
- ✅ **ErrorMessage**: Alert roles, ARIA live regions, dismiss button
- ✅ **LoadingSpinner**: Status roles, ARIA labels, screen reader support
- ✅ **RestaurantCard**: Semantic HTML, heading hierarchy, accessible links
- ✅ **ReviewCard**: Article structure, definition lists, time elements

### Pages with Accessibility Tests

- ✅ **RestaurantsPage**: Page structure, loading states, error handling
- ✅ **ReviewsPage**: Page structure, list accessibility, empty states
- ✅ **RestaurantDetailsPage**: Page structure, navigation, form links
- ✅ **SubmitReviewPage**: Form structure, field labels, error handling

## Running Accessibility Tests

### Run All Tests (Including A11y)

```bash
npm test
```

### Run Only Accessibility Tests

```bash
npm test -- a11y
```

### Run Tests for Specific Component

```bash
npm test -- Header.a11y
```

## What Gets Tested

### Automated Checks (via axe-core)

1. **Color Contrast**: Text meets WCAG AA standards
2. **ARIA Attributes**: Proper use of ARIA roles, labels, and properties
3. **Keyboard Navigation**: All interactive elements are keyboard accessible
4. **Semantic HTML**: Proper use of HTML5 semantic elements
5. **Form Labels**: All form inputs have associated labels
6. **Image Alt Text**: Images have descriptive alt text
7. **Heading Hierarchy**: Proper heading order (h1 → h2 → h3)
8. **Landmarks**: Proper use of ARIA landmarks
9. **Focus Management**: Focus indicators and tab order

### Manual Checks (Documented in Code)

1. **Keyboard Navigation**: Full keyboard functionality
2. **Screen Reader**: Tested with screen readers
3. **Focus Indicators**: Visible focus states
4. **Error Messages**: Accessible error announcements

## Integration with CI/CD

Accessibility tests should run as part of the CI/CD pipeline:

```yaml
# Example GitHub Actions
- name: Run accessibility tests
  run: npm test -- a11y
```

## Continuous Improvement

1. **Regular Reviews**: Review accessibility test results regularly
2. **Update Tests**: Add tests for new components
3. **Fix Violations**: Address any violations immediately
4. **Manual Testing**: Complement automated tests with manual testing
5. **User Testing**: Test with real users and assistive technologies

## Resources

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [axe-core Rules](https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md)
- [WebAIM Accessibility Checklist](https://webaim.org/standards/wcag/checklist)
- [MDN Accessibility Guide](https://developer.mozilla.org/en-US/docs/Web/Accessibility)

## Reporting Issues

If you find accessibility issues:

1. Create a test that reproduces the issue
2. Fix the issue
3. Verify the test passes
4. Document the fix in the commit message
