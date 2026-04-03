import {BASE_URL} from './config';

export const getNews = async () => {
  const res = await fetch(`${BASE_URL}/news`);
  return res.json();
};