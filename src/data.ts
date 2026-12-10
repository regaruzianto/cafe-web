export type Category = 'Coffee' | 'Iced' | 'Non-Coffee' | 'Pastries' | 'Breakfast' | 'Dessert'

export interface MenuItem {
  id: number
  name: string
  category: Category
  price: number
  description: string
  image: string
  badge?: string
}

const img = (n: string) => `${import.meta.env.BASE_URL}img/${n}.jpg`

export const menuItems: MenuItem[] = [
  { id: 1, name: 'Cafe Latte', category: 'Coffee', price: 13, description: 'Smooth espresso with silky steamed milk.', image: img('latte'), badge: 'Best Seller' },
  { id: 2, name: 'Cappuccino', category: 'Coffee', price: 13, description: 'Rich espresso, steamed milk and soft foam.', image: img('cappuccino'), badge: 'Popular' },
  { id: 3, name: 'Americano', category: 'Coffee', price: 10, description: 'Bold espresso finished with hot water.', image: img('americano') },
  { id: 4, name: 'Flat White', category: 'Coffee', price: 14, description: 'Velvety milk with a stronger espresso finish.', image: img('flatwhite') },
  { id: 5, name: 'Iced Caramel Latte', category: 'Iced', price: 16, description: 'Creamy iced latte with caramel sweetness.', image: img('icedcaramel'), badge: 'Best Seller' },
  { id: 6, name: 'Cold Brew', category: 'Iced', price: 15, description: 'Slow-steeped coffee with a mellow finish.', image: img('coldbrew') },
]

export const categories: ('All' | Category)[] = ['All', 'Coffee', 'Iced', 'Non-Coffee', 'Pastries', 'Breakfast', 'Dessert']

export const testimonials = [
  { name: 'Aina M.', role: 'Regular customer', text: 'The coffee is consistently good and the pastries are always fresh. It feels cozy without being too crowded.' },
  { name: 'Daniel R.', role: 'Weekend visitor', text: 'Pine Brew has the kind of atmosphere that makes you want to stay a little longer. Great drinks, friendly staff, and a beautiful space.' },
  { name: 'Sofia L.', role: 'Latte lover', text: 'I always recommend the iced latte here. Smooth coffee, nice balance, and one of my favorite café spots in town.' },
]
