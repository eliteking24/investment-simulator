// utils/calculations.js

export function calculateFutureValue(P, PMT, r, t) {
  r = r / 100;

  if (r === 0) {
    return P + PMT * t * 12;
  }

  const n = t * 12;
  const monthlyRate = r / 12;

  const futureValue =
    P * Math.pow(1 + monthlyRate, n) +
    PMT * ((Math.pow(1 + monthlyRate, n) - 1) / monthlyRate);

  return futureValue;
}

export function adjustForInflation(value, inflation, t) {
  inflation = inflation / 100;
  return value / Math.pow(1 + inflation, t);
}

export function totalInvested(P, PMT, t) {
  return P + PMT * t * 12;
}