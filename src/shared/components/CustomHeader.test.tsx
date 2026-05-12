import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { CustomHeader } from './CustomHeader';


describe('CustomHeader', () => {

  const title = 'test title';
  const description = 'TEST, Description';

  test('should render the title correctly', () => {

    render(<CustomHeader tittle={title} description='' />);

    screen.debug();

    expect(screen.getByText(title)).toBeDefined();
    expect(screen.getByText(title)).not.toBeNull();
  })

  test('should render the description when provided', () => {



    render(<CustomHeader tittle={title} description={description} />);

    screen.debug();

    expect(screen.getByText(description)).toBeDefined();
    expect(screen.getByRole('paragraph')).toBeDefined();
    expect(screen.getByText(description)).not.toBeNull();

  })

  test('should not render the description when not provided', () => {

    const { container } = render(<CustomHeader tittle={title} description='' />);

    const divElement = container.querySelector('.content-center');

    const h1 = divElement?.querySelector('h1');
    expect(h1?.innerHTML).toBe(title);

  })


})

