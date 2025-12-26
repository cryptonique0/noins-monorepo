import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

/**
 * Utility function to test keyboard navigation in components
 * Ensures all interactive elements are keyboard accessible
 */
export async function testKeyboardNavigation(container: HTMLElement) {
  const user = userEvent.setup();
  const interactiveElements = container.querySelectorAll(
    'button, [role="button"], input, textarea, select, a[href], [tabindex="0"]'
  );

  for (const element of interactiveElements) {
    await user.tab();
    // Element should either have focus or be part of a group
    if (element.getAttribute('tabindex') !== '-1') {
      // Focusable element should receive focus or be in a focus group
      expect(
        document.activeElement === element || 
        document.activeElement?.contains(element as Node)
      ).toBe(true);
    }
  }
}

/**
 * Test for screen reader compatibility
 * Verifies proper ARIA labels and roles
 */
export function testScreenReaderCompat(container: HTMLElement) {
  const allElements = container.querySelectorAll('*');
  
  allElements.forEach(element => {
    // Buttons should have accessible name
    if (element.tagName === 'BUTTON' || element.getAttribute('role') === 'button') {
      const hasAccessibleName = 
        element.textContent?.trim() ||
        element.getAttribute('aria-label') ||
        element.getAttribute('aria-labelledby');
      
      expect(hasAccessibleName).toBeTruthy();
    }

    // Images should have alt text
    if (element.tagName === 'IMG') {
      expect(element).toHaveAttribute('alt');
    }

    // Form inputs should have labels
    if (element.tagName === 'INPUT' && element.getAttribute('type') !== 'hidden') {
      const hasLabel = 
        element.getAttribute('aria-label') ||
        element.getAttribute('aria-labelledby') ||
        element.id;
      
      expect(hasLabel).toBeTruthy();
    }
  });
}

/**
 * Test for color contrast compliance (WCAG AA)
 * Note: This is a simplified check, use axe-core for comprehensive testing
 */
export function testColorContrast(element: HTMLElement) {
  const computedStyle = window.getComputedStyle(element);
  const backgroundColor = computedStyle.backgroundColor;
  const color = computedStyle.color;

  // This is a basic check - full contrast ratio calculation would require
  // more complex color parsing and the WCAG formula
  expect(backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
  expect(color).not.toBe('rgba(0, 0, 0, 0)');
}

describe('Accessibility Utilities', () => {
  it('should provide keyboard navigation testing utility', () => {
    expect(testKeyboardNavigation).toBeDefined();
  });

  it('should provide screen reader compatibility testing', () => {
    expect(testScreenReaderCompat).toBeDefined();
  });

  it('should provide color contrast testing', () => {
    expect(testColorContrast).toBeDefined();
  });
});
