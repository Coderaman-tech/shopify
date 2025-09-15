import { getAllCategory, getAllProduct, getSingleProduct, getProductByCategory } from '../../request/request';

global.fetch = jest.fn();

describe('API tests', () => {
  afterEach(() => {
    jest.clearAllMocks(); 
  });

  test('getAllCategory returns status code 200', async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: jest.fn().mockResolvedValue([]),
    });

    const response = await getAllCategory();

    expect(response).toEqual([]);  
    expect(fetch).toHaveBeenCalledWith('https://fakestoreapi.com/products/categories');
  });

  test('getAllProduct returns status code 200', async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: jest.fn().mockResolvedValue([]),
    });

    const response = await getAllProduct();

    expect(response).toEqual([]);
    expect(fetch).toHaveBeenCalledWith('https://fakestoreapi.com/products');
  });

  test('getSingleProduct returns status code 200', async () => {
    const productId = 1;
    fetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: jest.fn().mockResolvedValue({ id: productId }),
    });

    const response = await getSingleProduct(productId);

    expect(response).toEqual({ id: productId });
    expect(fetch).toHaveBeenCalledWith(`https://fakestoreapi.com/products/${productId}`);
  });

  test('getProductByCategory returns status code 200', async () => {
    const category = 'electronics';
    fetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: jest.fn().mockResolvedValue([]),
    });

    const response = await getProductByCategory(category);

    expect(response).toEqual([]);
    expect(fetch).toHaveBeenCalledWith(`https://fakestoreapi.com/products/category/${category}`);
  });

  test('getAllCategory returns status code 404 on failure', async () => {
    fetch.mockResolvedValueOnce({
      ok: false,
      status: 404,
      json: jest.fn().mockResolvedValue({ message: 'Not found' }),
    });

    const response = await getAllCategory();

    expect(response).toEqual({ message: 'Not found' });
    expect(fetch).toHaveBeenCalledWith('https://fakestoreapi.com/products/categories');
  });
});
