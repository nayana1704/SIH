// Mock Test Example
// These are simplified tests for practice and development

describe('Calculator - Mock Tests', () => {
  test('should add two numbers correctly', () => {
    const add = (a, b) => a + b;
    expect(add(2, 3)).toBe(5);
  });

  test('should handle string concatenation', () => {
    const concat = (a, b) => a + b;
    expect(concat('Hello, ', 'World!')).toBe('Hello, World!');
  });
});
