/**
 * SHOPORA – Category definitions for navigation and category pages.
 */

export const categories = {
  men: {
    label: 'Men',
    slug: 'men',
    subcategories: [
      'Shirts', 'T-Shirts', 'Jeans', 'Formal Pants', 'Casual Pants',
      'Jackets', 'Traditional Wear', 'Shoes', 'Sneakers', 'Sandals',
    ],
  },
  women: {
    label: 'Women',
    slug: 'women',
    subcategories: [
      'Tops', 'T-Shirts', 'Dresses', 'Kurtis', 'Sarees',
      'Jeans', 'Leggings', 'Western Wear', 'Traditional Wear',
      'Heels', 'Flats', 'Handbags',
    ],
  },
  kids: {
    label: 'Kids',
    slug: 'kids',
    subcategories: [
      'Boys Clothing', 'Girls Clothing', 'Kids Shoes',
      'Casual Wear', 'Party Wear',
    ],
  },
  accessories: {
    label: 'Accessories',
    slug: 'accessories',
    subcategories: [
      'Watches', 'Sunglasses', 'Belts', 'Wallets', 'Handbags', 'Jewellery',
    ],
  },
  footwear: {
    label: 'Footwear',
    slug: 'footwear',
    subcategories: [
      'Casual Shoes', 'Sports Shoes', 'Boots', 'Slippers',
    ],
  },
};

export const navCategories = ['men', 'women', 'kids', 'accessories', 'footwear'];

export default categories;
