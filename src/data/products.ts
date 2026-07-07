export interface Product {
  id: number
  name: string
  image: string
  description: string
  shortDescription: string
  price: number
}

const products: Array<Product> = [
  {
    id: 1,
    name: 'Field Notes Launch Kit',
    image: '/placeholder.png',
    description:
      'A compact starter bundle for shipping a focused web presence quickly: a responsive landing page, product detail route, Netlify deployment settings, and a clean content model that is ready to customize.',
    shortDescription:
      'A deploy-ready starter bundle for a crisp product launch page.',
    price: 2480,
  },
]

export default products
