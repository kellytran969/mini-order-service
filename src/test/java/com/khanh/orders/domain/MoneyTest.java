package com.khanh.orders.domain;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import org.junit.jupiter.api.Test;

/**
 * Acceptance tests for MOS-1, provided by your mentor.
 * Add at least 3 tests of your own at the bottom.
 */
class MoneyTest {

    @Test
    void createsMoneyAndNormalizesCurrency() {
        Money price = new Money(1299, " usd ");

        assertEquals(1299, price.cents());
        assertEquals("USD", price.currency());
    }

    @Test
    void rejectsNegativeCents() {
        assertThrows(IllegalArgumentException.class, () -> new Money(-1, "USD"));
    }

    @Test
    void rejectsInvalidCurrency() {
        assertThrows(IllegalArgumentException.class, () -> new Money(100, null));
        assertThrows(IllegalArgumentException.class, () -> new Money(100, " "));
        assertThrows(IllegalArgumentException.class, () -> new Money(100, "US"));
        assertThrows(IllegalArgumentException.class, () -> new Money(100, "US1"));
    }

    @Test
    void addsMoneyWithSameCurrencyWithoutChangingOriginals() {
        Money first = new Money(1299, "USD");
        Money second = new Money(501, "USD");

        Money total = first.add(second);

        assertEquals(new Money(1800, "USD"), total);
        assertEquals(1299, first.cents());
        assertEquals(501, second.cents());
    }

    @Test
    void rejectsAddingDifferentCurrenciesOrNull() {
        Money dollars = new Money(100, "USD");

        assertThrows(IllegalArgumentException.class,
                () -> dollars.add(new Money(100, "EUR")));
        assertThrows(IllegalArgumentException.class, () -> dollars.add(null));
    }

    @Test
    void multipliesMoney() {
        Money price = new Money(250, "USD");

        assertEquals(new Money(750, "USD"), price.multiply(3));
        assertEquals(new Money(0, "USD"), price.multiply(0));
        assertThrows(IllegalArgumentException.class, () -> price.multiply(-1));
    }

    @Test
    void equalMoneyHasEqualHashCode() {
        Money first = new Money(1299, "USD");
        Money second = new Money(1299, "usd");

        assertEquals(first, second);
        assertEquals(first.hashCode(), second.hashCode());
        assertNotEquals(first, new Money(1300, "USD"));
        assertNotEquals(first, new Money(1299, "EUR"));
    }

    @Test
    void formatsMoneyForDisplay() {
        assertEquals("USD 12.99", new Money(1299, "USD").toString());
        assertEquals("USD 0.05", new Money(5, "USD").toString());
        assertEquals("USD 12.00", new Money(1200, "USD").toString());
    }

    // TODO MOS-1: Add at least 3 tests of your own below.
    // Ideas: zero money, adding zero, multiply by 1, equals with null,
    // equals with a different type, large amounts.
}
