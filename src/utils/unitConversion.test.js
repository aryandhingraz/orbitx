import { describe, it, expect } from 'vitest';
import {
  celsiusToFahrenheit,
  fahrenheitToCelsius,
  kmhToMph,
  mphToKmh,
} from './unitConversion.js';

describe('unitConversion utilities', () => {
  it('converts Celsius to Fahrenheit accurately', () => {
    expect(celsiusToFahrenheit(0)).toBe(32);
    expect(celsiusToFahrenheit(100)).toBe(212);
    expect(celsiusToFahrenheit(25)).toBe(77);
    expect(celsiusToFahrenheit(-40)).toBe(-40);
  });

  it('converts Fahrenheit to Celsius accurately', () => {
    expect(fahrenheitToCelsius(32)).toBe(0);
    expect(fahrenheitToCelsius(212)).toBe(100);
    expect(fahrenheitToCelsius(77)).toBe(25);
    expect(fahrenheitToCelsius(-40)).toBe(-40);
  });

  it('converts km/h to mph accurately', () => {
    expect(kmhToMph(0)).toBe(0);
    expect(kmhToMph(100)).toBe(62);
    expect(kmhToMph(50)).toBe(31);
  });

  it('converts mph to km/h accurately', () => {
    expect(mphToKmh(0)).toBe(0);
    expect(mphToKmh(62)).toBe(100);
    expect(mphToKmh(31)).toBe(50);
  });

  it('returns null safely for null, undefined, and NaN inputs', () => {
    expect(celsiusToFahrenheit(null)).toBeNull();
    expect(celsiusToFahrenheit(undefined)).toBeNull();
    expect(celsiusToFahrenheit(NaN)).toBeNull();
    expect(fahrenheitToCelsius(null)).toBeNull();
    expect(kmhToMph(undefined)).toBeNull();
    expect(mphToKmh(NaN)).toBeNull();
  });
});
