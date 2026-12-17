import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { BiAward, BiHourglass } from 'react-icons/bi';

import type { CourseGlanceRow } from '@/components/courseGlanceSection';
import { CourseGlanceSection } from '@/components/courseGlanceSection';

const image = { src: '/test.jpg', width: 640, height: 613 };

const rows: CourseGlanceRow[] = [
  { icon: BiHourglass, label: 'Time to Complete', text: '3 months' },
  { icon: BiAward, label: 'Credential', text: 'A certificate' },
];

describe('CourseGlanceSection', () => {
  it('renders a table named by its heading with a header and value in each row', () => {
    render(<CourseGlanceSection image={image} rows={rows} />);

    expect(screen.getByRole('table', { name: 'The Course at a Glance' })).toBeTruthy();
    expect(screen.getAllByRole('rowheader').map(e => e.textContent)).toEqual([ 'Time to Complete', 'Credential' ]);
    expect(screen.getAllByRole('cell').map(e => e.textContent)).toEqual([ '3 months', 'A certificate' ]);
  });

  it('marks up the table with schema.org microdata linked to the course', () => {
    const { container } = render(<CourseGlanceSection image={image} rows={rows} heading="At a Glance" schemaCourseId="#course" />);
    const schemaTable = container.querySelector('[itemscope][itemtype="https://schema.org/Table"]');

    expect(schemaTable?.querySelector('[itemprop="name"]')?.textContent).toBe('At a Glance');
    expect(schemaTable?.querySelector('link[itemprop="about"]')?.getAttribute('href')).toBe('#course');
    expect(schemaTable?.querySelector('table')).toBeTruthy();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<CourseGlanceSection image={image} rows={rows} />);

    expect((await axe(container)).violations).toEqual([]);
  });
});
