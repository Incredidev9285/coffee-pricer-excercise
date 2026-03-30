export type Category = 'size' | 'creamer';
export type Option =
  | 'small'
  | 'medium'
  | 'large'
  | 'none'
  | 'dairy'
  | 'non-dairy';
export type Price = number;

export interface Pricer {
  /**
   * Invoked each time the user makes a selection.
   * No need to validate arguments, the caller validates the
   * arguments before this function is invoked.
   * @returns the total price of the coffee so far given all the
   * selections made
   */
  (category: Category, option: Option): Price;
}

type SizeOption = Extract<Option, 'small' | 'medium' | 'large'>;
type CreamerOption = Extract<Option, 'none' | 'dairy' | 'non-dairy'>;

type SelectionState = Readonly<{
  size?: SizeOption;
  creamer?: CreamerOption;
}>;

const SIZE_PRICES: Readonly<Record<SizeOption, Price>> = {
  small: 1.0,
  medium: 1.5,
  large: 2.0,
};

const CREAMER_PRICES: Readonly<Record<CreamerOption, Price>> = {
  none: 0.0,
  dairy: 0.25,
  'non-dairy': 0.5,
};

const isSizeOption = (option: Option): option is SizeOption =>
  option === 'small' || option === 'medium' || option === 'large';

const isCreamerOption = (option: Option): option is CreamerOption =>
  option === 'none' || option === 'dairy' || option === 'non-dairy';

const calculatePrice = (state: SelectionState): Price => {
  const sizePrice = state.size ? SIZE_PRICES[state.size] : 0;
  const creamerPrice = state.creamer ? CREAMER_PRICES[state.creamer] : 0;

  return sizePrice + creamerPrice;
};

/**
 * A new pricer is created for each coffee being purchased.
 */
export const createPricer = (): Pricer => {
  let state: SelectionState = {};

  return (category: Category, option: Option): Price => {
    if (category === 'size' && isSizeOption(option)) {
      state = { ...state, size: option };
      return calculatePrice(state);
    }

    if (category === 'creamer' && isCreamerOption(option)) {
      state = { ...state, creamer: option };
      return calculatePrice(state);
    }

    return calculatePrice(state);
  };
};