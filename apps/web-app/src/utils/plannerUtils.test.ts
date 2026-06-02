import { describe, it, expect } from 'vitest';
import { calculateAgingDiscount } from './plannerUtils';

describe('calculateAgingDiscount', () => {
  it('should return null if sellPrice is null', () => {
    expect(calculateAgingDiscount(null, 100)).toBeNull();
  });

  it('should calculate original price correctly (+10% and ceil to nearest 10)', () => {
    // 1000 * 1.1 = 1100 -> ceil to 10 -> 1100
    const result1 = calculateAgingDiscount(1000, 10);
    expect(result1?.originalPrice).toBe(1100);

    // 1005 * 1.1 = 1105.5 -> ceil(1105.5 / 10) * 10 = 1110
    const result2 = calculateAgingDiscount(1005, 10);
    expect(result2?.originalPrice).toBe(1110);
  });

  it('should apply no discount for aging <= 60 days', () => {
    const result = calculateAgingDiscount(1000, 60);
    expect(result?.discount).toBe(0);
    expect(result?.specialPrice).toBe(1000);
  });

  it('should apply 5% discount for aging > 60 days and <= 90 days', () => {
    const result = calculateAgingDiscount(1000, 61);
    expect(result?.discount).toBe(0.05);
    // 1000 * 0.95 = 950 -> floor(950/10)*10 = 950
    expect(result?.specialPrice).toBe(950);
  });

  it('should apply 10% discount for aging > 90 days and <= 120 days', () => {
    const result = calculateAgingDiscount(1000, 91);
    expect(result?.discount).toBe(0.10);
    // 1000 * 0.90 = 900
    expect(result?.specialPrice).toBe(900);
  });

  it('should apply 20% discount for aging > 120 days', () => {
    const result = calculateAgingDiscount(1000, 121);
    expect(result?.discount).toBe(0.20);
    // 1000 * 0.80 = 800
    expect(result?.specialPrice).toBe(800);
  });

  it('should floor special price to nearest 10 correctly', () => {
    // sellPrice = 1005
    // aging = 91 -> 10% discount -> special = 1005 * 0.9 = 904.5 -> floor(904.5/10)*10 = 900
    const result = calculateAgingDiscount(1005, 91);
    expect(result?.specialPrice).toBe(900);
  });

  it('should handle 0 sellPrice correctly', () => {
    const result = calculateAgingDiscount(0, 150);
    expect(result?.originalPrice).toBe(0);
    expect(result?.specialPrice).toBe(0);
  });
});
