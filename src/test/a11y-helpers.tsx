import { ReactElement } from 'react';
import { render, RenderResult } from '@testing-library/react';
import axe from 'axe-core';

interface AxeViolation {
  id: string;
  description: string;
  helpUrl: string;
  nodes: unknown[];
}

interface AxeResults {
  violations: AxeViolation[];
  passes: unknown[];
  incomplete: unknown[];
  inapplicable: unknown[];
}

/**
 * Helper function to test accessibility of a component
 * @param component - React component to test
 * @param options - Additional options for rendering
 */
export async function testA11y(
  component: ReactElement,
  options?: { skipFailures?: boolean }
) {
  const { container } = render(component);
  const results = (await axe.run(container)) as AxeResults;

  if (options?.skipFailures) {
    // Just log violations without failing
    if (results.violations.length > 0) {
      console.warn('Accessibility violations:', results.violations);
    }
  } else {
    // Fail test if violations found
    if (results.violations.length > 0) {
      const violations = results.violations
        .map(
          (v: AxeViolation) =>
            `  - ${v.id}: ${v.description}\n    Help: ${v.helpUrl}\n    Nodes: ${v.nodes.length}`
        )
        .join('\n');
      throw new Error(
        `Accessibility violations found:\n${violations}\n\nTotal: ${results.violations.length} violation(s)`
      );
    }
  }

  return results;
}

/**
 * Test accessibility on an already rendered component
 */
export async function testA11yOnRender(renderResult: RenderResult) {
  const results = (await axe.run(renderResult.container)) as AxeResults;
  if (results.violations.length > 0) {
    const violations = results.violations
      .map(
        (v: AxeViolation) =>
          `  - ${v.id}: ${v.description}\n    Help: ${v.helpUrl}\n    Nodes: ${v.nodes.length}`
      )
      .join('\n');
    throw new Error(
      `Accessibility violations found:\n${violations}\n\nTotal: ${results.violations.length} violation(s)`
    );
  }
  return results;
}

