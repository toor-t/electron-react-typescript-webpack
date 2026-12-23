import * as React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Application from '../../src/Application';

test('renders the application content', () => {
 render(<Application />);
 expect(screen.getByAltText('logo')).toBeInTheDocument();
 expect(screen.getByRole('link', { name: 'Learn React' })).toHaveAttribute('href', 'https://reactjs.org');
});
