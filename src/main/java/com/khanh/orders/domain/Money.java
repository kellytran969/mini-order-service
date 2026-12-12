package com.khanh.orders.domain;

import java.util.Objects;

/**
 * MOS-1: Implement this value object.
 *
 * A Money object must always be valid. If it exists, its amount is
 * not negative and its currency is a normalized 3-letter code.
 */
public final class Money {

    private final long cents;
    private final String currency;

    public Money(long cents, String currency) {
        // TODO MOS-1: Validate cents and currency before assigning.
        // Reject invalid values with IllegalArgumentException.
        // Normalize currency by trimming spaces and using upper case.
        this.cents = cents;
        this.currency = currency;
    }

    public long cents() {
        // TODO MOS-1
        throw new UnsupportedOperationException("TODO MOS-1");
    }

    public String currency() {
        // TODO MOS-1
        throw new UnsupportedOperationException("TODO MOS-1");
    }

    public Money add(Money other) {
        // TODO MOS-1: Return a new Money. Do not change this object.
        throw new UnsupportedOperationException("TODO MOS-1");
    }

    public Money multiply(int quantity) {
        // TODO MOS-1: Return a new Money. Reject negative quantity.
        throw new UnsupportedOperationException("TODO MOS-1");
    }

    @Override
    public boolean equals(Object other) {
        // TODO MOS-1: Two Money objects are equal when cents and
        // currency are both equal.
        return super.equals(other);
    }

    @Override
    public int hashCode() {
        // TODO MOS-1: Must be consistent with equals.
        // Hint: Objects.hash(...) may help once equals is correct.
        return Objects.hash(cents, currency);
    }

    @Override
    public String toString() {
        // TODO MOS-1: Return text like "USD 12.99" or "USD 0.05".
        throw new UnsupportedOperationException("TODO MOS-1");
    }
}
