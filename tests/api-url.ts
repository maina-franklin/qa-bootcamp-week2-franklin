export const API = (
  process.env.TOOLSHOP_API_URL ?? 'https://api.practicesoftwaretesting.com'
).replace(/\/+$/, '');
