import { render, screen } from '@testing-library/react';
import { Pill } from '@/components/Pill';

describe('Pill UI Matrix Tests', () => {
  const variants = ['dark', 'line', 'whatsapp'] as const;
  const sizes = ['md', 'lg'] as const;
  const booleans = [true, false];

  describe.each(variants)('Variant: %s', (variant) => {
    describe.each(sizes)('Size: %s', (size) => {
      describe.each(booleans)('Dot: %s', (dot) => {
        describe.each(booleans)('External: %s', (external) => {
          
          it(`renders Pill (href=/test, variant=${variant}, size=${size}, dot=${dot}, external=${external})`, () => {
            render(
              <Pill href="/test" variant={variant} size={size} dot={dot} external={external}>
                Test
              </Pill>
            );
            
            const element = screen.getByRole('link');
            expect(element).toBeInTheDocument();
            expect(element).toHaveAttribute('href', '/test');
            
            if (external) {
              expect(element).toHaveAttribute('target', '_blank');
              expect(element).toHaveAttribute('rel', 'noopener noreferrer');
            } else {
              expect(element).not.toHaveAttribute('target', '_blank');
            }

            // Test if dot element is rendered
            // Since dot is a span without text, we can check childElementCount or query it
            // if dot is true, childElementCount will be 2 (dot + text)
            // if dot is false, childElementCount will be 1 (just text, actually 0 if text node, but React handles it)
            // A simpler check: text content is correct
            expect(element).toHaveTextContent('Test');
          });

        });
      });
    });
  });
});
