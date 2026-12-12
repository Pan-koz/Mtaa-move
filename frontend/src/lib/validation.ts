/** Limits mirror the backend DTOs. */
export const COMPLAINT_MIN = 10;
export const COMPLAINT_MAX = 2000;
export const FARE_MAX = 10_000;

/** Positive, at most KES 10,000, at most two decimal places. */
export function validateFareAmount(
  raw: string,
): { value: number } | { error: string } {
  const s = raw.trim();

  if (!s) {
    return { error: "Enter the amount you paid, in KES." };
  }

  // Reject invalid formats, including more than two decimal places.
  if (!/^(?:\d+(?:\.\d{1,2})?|\.\d{1,2})$/.test(s)) {
    return {
      error:
        "Enter a valid amount with at most two decimal places, e.g. 100 or 150.50.",
    };
  }

  const value = Number(s);

  if (value <= 0) {
    return { error: "The amount must be greater than zero." };
  }

  if (value > FARE_MAX) {
    return {
      error: `The amount can't be more than KES ${FARE_MAX.toLocaleString("en-KE")}.`,
    };
  }

  return { value };
}

/** Complaint description must contain 10–2,000 characters. */
export function validateComplaintDescription(
  raw: string,
): { value: string } | { error: string } {
  const value = raw.trim();

  if (value.length < COMPLAINT_MIN) {
    return {
      error: `Please describe what happened (at least ${COMPLAINT_MIN} characters).`,
    };
  }

  if (value.length > COMPLAINT_MAX) {
    return {
      error: `Your complaint cannot exceed ${COMPLAINT_MAX} characters.`,
    };
  }

  return { value };
}
