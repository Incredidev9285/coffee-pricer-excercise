import { createPricer } from './pricer';

describe('createPricer', () => {
  it('provides the latest price given the options selected so far', () => {
    const pricer = createPricer();

    pricer('size', 'small');
    const defaultPrice = pricer('creamer', 'none');
    expect(defaultPrice).toBe(1.0);

    const priceAfterFirstSelection = pricer('creamer', 'dairy');
    expect(priceAfterFirstSelection).toBe(1.25);

    const priceAfterSecondSelection = pricer('creamer', 'non-dairy');
    expect(priceAfterSecondSelection).toBe(1.5);

    const priceAfterThirdSelection = pricer('size', 'large');
    expect(priceAfterThirdSelection).toBe(2.5);
  });

  it('replaces previous size selection instead of accumulating', () => {
    const pricer = createPricer();

    pricer('size', 'small');
    pricer('creamer', 'none');

    const updatedPrice = pricer('size', 'medium');
    expect(updatedPrice).toBe(1.5);
  });

  it('replaces previous creamer selection instead of accumulating', () => {
    const pricer = createPricer();

    pricer('size', 'small');
    pricer('creamer', 'dairy');

    const updatedPrice = pricer('creamer', 'non-dairy');
    expect(updatedPrice).toBe(1.5);
  });

  it('keeps each pricer instance isolated per coffee order', () => {
    const firstPricer = createPricer();
    const secondPricer = createPricer();

    firstPricer('size', 'large');
    firstPricer('creamer', 'dairy');

    secondPricer('size', 'small');
    const secondPrice = secondPricer('creamer', 'none');

    expect(secondPrice).toBe(1.0);
  });

  it('returns partial total if only one category has been selected so far', () => {
    const pricer = createPricer();

    expect(pricer('size', 'medium')).toBe(1.5);
  });
});