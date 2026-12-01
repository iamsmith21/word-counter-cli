// Now we will write the test cases to prove and test our application and to find any boundary cases if they are working properly.

import { describe } from "node:test";
import { analyzeText } from "./wordCounter";

describe("Text Analysis Core Logic", () => {
  it("should correctly count words, lines, and chars for normal text", () => {
    const text = "Hello world\nThis is a test";
    const result = analyzeText(text);

    expect(result.words).toBe(6);
    expect(result.lines).toBe(2);
    expect(result.characters).toBe(26);
  });

  it("should handle empty strings gracefully", () => {
    // Empty input
    const result = analyzeText("");

    expect(result.words).toBe(0);
    expect(result.lines).toBe(1);
    expect(result.characters).toBe(0);
  });

  it("should ignore extra spaces around and between the words", () => {
    const text = "  Hello    World   ";
    const result = analyzeText(text);

    expect(result.words).toBe(2);
  });

  it("should handle Windows style line endings (\\r\\n)", () => {
    const text = "Line one\r\nLine Two";
    const result = analyzeText(text);

    expect(result.lines).toBe(2);
  });
});

//Test suite : PASS
