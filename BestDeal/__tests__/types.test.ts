// 类型定义测试
interface Product {
  id: string;
  title: string;
  price: number;
  platform: 'taobao' | 'jd' | 'pdd';
  rating: number;
  reviewCount: number;
}

describe('Type Definitions', () => {
  test('Product interface should work correctly', () => {
    const product: Product = {
      id: '1',
      title: 'iPhone 15 Pro',
      price: 7999,
      platform: 'taobao',
      rating: 4.8,
      reviewCount: 1250,
    };

    expect(product.id).toBe('1');
    expect(product.platform).toBe('taobao');
    expect(typeof product.price).toBe('number');
    expect(Array.isArray([product])).toBe(true);
  });

  test('Product validation should work', () => {
    const isValidProduct = (product: any): product is Product => {
      return (
        typeof product.id === 'string' &&
        typeof product.title === 'string' &&
        typeof product.price === 'number' &&
        ['taobao', 'jd', 'pdd'].includes(product.platform) &&
        typeof product.rating === 'number' &&
        typeof product.reviewCount === 'number'
      );
    };

    const validProduct = {
      id: '1',
      title: 'Test',
      price: 100,
      platform: 'taobao',
      rating: 4.5,
      reviewCount: 100,
    };

    const invalidProduct = {
      id: 1, // 应该是string
      title: 'Test',
      price: '100', // 应该是number
    };

    expect(isValidProduct(validProduct)).toBe(true);
    expect(isValidProduct(invalidProduct)).toBe(false);
  });
}); 