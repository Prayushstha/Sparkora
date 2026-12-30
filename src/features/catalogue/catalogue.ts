import type { Product } from '../../types/product';

export const clearFilters = { brands: [], category: '', stock: '', min: '', max: '' };

export const sortLabels = {
  recommended: 'Recommended',
  low: 'Price: Low to high',
  high: 'Price: High to low',
  newest: 'Newest',
  popular: 'Popularity',
};

export interface Filters {
  category: string;
  brands: string[];
  min: string;
  max: string;
  stock: string;
  query: string;
  sort: string;
  page: number;
}

function amount(value: string | null) {
  return value && /^\d+$/.test(value) && Number.isSafeInteger(Number(value)) ? value : '';
}

export function readFilters(params: URLSearchParams, category?: string): Filters {
  const sort = params.get('sort') ?? '';
  const stock = params.get('stock');
  return {
    category: category ?? params.get('category') ?? '',
    brands: params.getAll('brand').filter(Boolean),
    min: amount(params.get('min')),
    max: amount(params.get('max')),
    stock: stock === 'in' || stock === 'out' ? stock : '',
    query: params.get('q')?.trim() ?? '',
    sort: Object.hasOwn(sortLabels, sort) ? sort : 'recommended',
    page: Number(amount(params.get('page'))) || 1,
  };
}

export function catalogueUrl(filters: Filters, search: boolean) {
  const params = new URLSearchParams();
  const { category, brands, min, max, stock, query, sort, page } = filters;
  if (query) params.set('q', query);
  if (search && category) params.set('category', category);
  brands.forEach((brand) => params.append('brand', brand));
  if (min) params.set('min', min);
  if (max) params.set('max', max);
  if (stock) params.set('stock', stock);
  if (sort !== 'recommended') params.set('sort', sort);
  if (page > 1) params.set('page', String(page));
  const path = search ? '/search' : category ? `/shop/${encodeURIComponent(category)}` : '/shop';
  return params.size ? `${path}?${params}` : path;
}

function normalize(value: string) {
  return value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}

export function matchesSearch(product: Product, query: string) {
  const text = normalize(`${product.brand} ${product.name}`);
  return normalize(query.trim())
    .split(/\s+/)
    .every((word) => text.includes(word));
}

export function getResults(products: Product[], filters: Filters) {
  const { category, brands, min, max, stock, query, sort } = filters;
  const matches = products.filter(
    (item) =>
      (!category || item.category.slug === category) &&
      (!brands.length || brands.includes(item.brand)) &&
      (!min || item.priceNpr >= Number(min)) &&
      (!max || item.priceNpr <= Number(max)) &&
      (!stock || item.inStock === (stock === 'in')) &&
      matchesSearch(item, query),
  );
  if (sort === 'low') matches.sort((a, b) => a.priceNpr - b.priceNpr);
  if (sort === 'high') matches.sort((a, b) => b.priceNpr - a.priceNpr);
  if (sort === 'newest') matches.sort((a, b) => b.listedOn.localeCompare(a.listedOn));
  if (sort === 'popular') matches.sort((a, b) => b.popularity - a.popularity);
  const pageSize = 6;
  const pages = Math.ceil(matches.length / pageSize);
  const page = Math.min(filters.page, pages || 1);
  return {
    items: matches.slice((page - 1) * pageSize, page * pageSize),
    page,
    pages,
    total: matches.length,
  };
}
