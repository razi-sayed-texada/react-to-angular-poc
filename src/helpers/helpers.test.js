import { NumberFormat, isValidNumber, sleep } from "./index";

describe("helpers", () => {
  describe("NumberFormat", () => {
    test("is working", () => {
      const expected = "string";
      const input = 12;

      expect(typeof NumberFormat.format(input)).toBe(expected);
    });
  });

  describe("isValidNumber", () => {
    test("accepts valid numbers", () => {
      expect(isValidNumber("100")).toBeTruthy();
      expect(isValidNumber(72)).toBeTruthy();
      expect(isValidNumber(9.12)).toBeTruthy();
    });

    test("rejects empty strings", () => {
      const input = " ";

      expect(isValidNumber(input)).toBeFalsy();
    });

    test("rejects scientific notation", () => {
      const input = "1e10";

      expect(isValidNumber(input)).toBeFalsy();
    });

    test("rejects invalid input", () => {
      const input = "not a number";

      expect(isValidNumber(input)).toBeFalsy();
    });

    test("rejects NaN and Infinity", () => {
      expect(isValidNumber(NaN)).toBeFalsy();
      expect(isValidNumber(Infinity)).toBeFalsy();
    });
  });

  describe("sleep", () => {
    test("works well", () => {
      expect(sleep(1)).resolves.toBe(undefined);
    });
  });
});
