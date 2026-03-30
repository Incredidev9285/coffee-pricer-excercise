# Coffee Pricer Exercise

This repository contains my TypeScript solution for the coffee vending machine pricing exercise.

## Problem Summary

A new `pricer` is created for each coffee order.  
Each time the user selects an option, the pricer is called with:

- `category`: `'size' | 'creamer'`
- `option`: one of the valid size or creamer options

The function must return the **current total price** based on the **latest selected options so far**.

### Pricing Rules

#### Size
- Small: $1.00
- Medium: $1.50
- Large: $2.00

#### Creamer
- None: $0.00
- Dairy: $0.25
- Non-Dairy: $0.50

## Approach

I used a closure-based implementation with:

- **no classes**
- **immutable-style state updates**
- **small pure helper functions**
- **explicit TypeScript types for safety and readability**

The returned pricer function stores the latest `size` and `creamer` selections for a single order, and recalculates the total price from the current state on each call.

This avoids bugs where earlier selections are accidentally accumulated instead of replaced.

## Why this design

The exercise emphasizes:

- maintainability over performance
- immutability
- reducing defects
- catching issues early through typing and tests

Because of that, I chose a simple functional design that is easy to reason about and easy to extend.

## Project Structure

```text
src/
  pricer.ts
  pricer.test.ts
package.json
tsconfig.json
README.md