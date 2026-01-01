import bcrypt from 'bcryptjs';

const data = {
  users: [
    {
      name: 'Shani',
      email: 'admin@example.com',
      password: bcrypt.hashSync('123456'),
      isAdmin: true,
    },
    {
      name: 'John',
      email: 'user@example.com',
      password: bcrypt.hashSync('123456'),
      isAdmin: false,
    },
  ],

  products: [
      {
        name: 'Gray T-shirt',
        slug: 'T-shirt',
        category: 'Shirts',
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop&crop=center',
        price: 120,
        countInStock: 10,
        brand: 'H&M',
        rating: 4.5,
        numReviews: 10,
        description: 'high quality shirt',
      },
      {
        name: 'Workout blue set',
        slug: 'workout-blue-set',
        category: 'Shirts',
        image: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=300&h=300&fit=crop&crop=center',
        price: 250,
        countInStock: 20,
        brand: 'H&M',
        rating: 4.0,
        numReviews: 10,
        description: 'high quality product',
      },
      {
        name: 'White Pants',
        slug: 'white-pant',
        category: 'Pants',
        image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&h=300&fit=crop&crop=center',
        price: 25,
        countInStock: 15,
        brand: 'H&M',
        rating: 4.5,
        numReviews: 14,
        description: 'high quality product',
      },
      {
        name: 'Crop cotton shirt',
        slug: 'crop-cotton-shirt',
        category: 'Shirts',
        image: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=300&h=300&fit=crop&crop=center',
        price: 65,
        countInStock: 5,
        brand: 'H&M',
        rating: 4.5,
        numReviews: 10,
        description: 'high quality product',
      },
    ],
  };
  
export default data;