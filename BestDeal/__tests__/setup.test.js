// 基础环境测试
describe('Test Environment Setup', () => {
  test('Jest is working', () => {
    expect(1 + 1).toBe(2);
  });

  test('Math operations work correctly', () => {
    expect(Math.max(1, 3, 2)).toBe(3);
    expect(Math.min(1, 3, 2)).toBe(1);
  });

  test('String operations work correctly', () => {
    expect('hello'.toUpperCase()).toBe('HELLO');
    expect('WORLD'.toLowerCase()).toBe('world');
  });

  test('Array operations work correctly', () => {
    const arr = [1, 2, 3];
    expect(arr.length).toBe(3);
    expect(arr.includes(2)).toBe(true);
    expect(arr.filter(x => x > 1)).toEqual([2, 3]);
  });
}); 