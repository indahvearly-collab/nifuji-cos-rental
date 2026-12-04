import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateBookingTotals,
  calculateRentalDays,
  computeAvailableStock,
  generateBookingCode,
  isValidDateString,
  isValidStatusTransition,
  slugify
} from '../src/utils/rentalMath.js';

test('isValidDateString validates real calendar dates', () => {
  assert.equal(isValidDateString('2026-12-03'), true);
  assert.equal(isValidDateString('2026-02-29'), false);
  assert.equal(isValidDateString('2026-13-01'), false);
  assert.equal(isValidDateString('03-12-2026'), false);
});

test('calculateRentalDays calculates inclusive rental days', () => {
  assert.equal(calculateRentalDays('2026-12-10', '2026-12-10'), 1);
  assert.equal(calculateRentalDays('2026-12-10', '2026-12-12'), 3);
  assert.throws(() => calculateRentalDays('2026-12-12', '2026-12-10'));
});

test('calculateBookingTotals computes snapshot subtotals and total amount', () => {
  const result = calculateBookingTotals(
    [
      { costumeId: 1, quantity: 2, dailyPrice: 135000 },
      { costumeId: 2, quantity: 1, dailyPrice: 185000 }
    ],
    3
  );
  assert.equal(result.totalDays, 3);
  assert.equal(result.items[0].subtotal, 810000);
  assert.equal(result.items[1].subtotal, 555000);
  assert.equal(result.totalAmount, 1365000);
});

test('computeAvailableStock prevents negative stock', () => {
  assert.equal(computeAvailableStock(3, 1), 2);
  assert.equal(computeAvailableStock(2, 2), 0);
  assert.equal(computeAvailableStock(2, 5), 0);
});

test('isValidStatusTransition enforces booking lifecycle rules', () => {
  assert.equal(isValidStatusTransition('Menunggu Pembayaran', 'Menunggu Verifikasi'), true);
  assert.equal(isValidStatusTransition('Menunggu Verifikasi', 'Dikonfirmasi'), true);
  assert.equal(isValidStatusTransition('Dikonfirmasi', 'Sedang Disewa'), true);
  assert.equal(isValidStatusTransition('Sedang Disewa', 'Selesai'), true);
  assert.equal(isValidStatusTransition('Selesai', 'Dibatalkan'), false);
  assert.equal(isValidStatusTransition('Dibatalkan', 'Dikonfirmasi'), false);
  assert.equal(isValidStatusTransition('Menunggu Pembayaran', 'Selesai'), false);
});

test('slugify and generateBookingCode produce expected formats', () => {
  assert.equal(slugify('Raiden Shogun - Genshin Impact!'), 'raiden-shogun-genshin-impact');
  assert.match(generateBookingCode(new Date('2026-12-03T00:00:00Z')), /^NFJ-20261203-[0-9A-F]{4}$/);
});
