import { Link, createFileRoute } from '@tanstack/react-router'
import products from '../../data/products'

export const Route = createFileRoute('/products/$productId')({
  component: RouteComponent,
  loader: async ({ params }) => {
    const product = products.find(
      (product) => product.id === +params.productId,
    )
    if (!product) {
      throw new Error('Product not found')
    }
    return product
  },
})

function RouteComponent() {
  const product = Route.useLoaderData()

  return (
    <main className="min-h-screen bg-[#f5f1e8] px-6 py-10 text-[#171614] md:px-10 lg:px-14">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <img
            src={product.image}
            alt={product.name}
            className="aspect-[4/3] w-full rounded-lg border border-[#171614]/15 object-cover mix-blend-multiply"
          />
        </div>

        <div className="rounded-lg border border-[#171614]/20 bg-[#fffaf0] p-8 shadow-[12px_12px_0_#171614]">
          <Link
            to="/"
            className="mb-8 inline-block text-sm font-bold uppercase tracking-[0.14em] text-[#776b5d] hover:text-[#5b241d]"
          >
            Back to all products
          </Link>
          <h1 className="mb-5 text-4xl font-black leading-tight md:text-6xl">
            {product.name}
          </h1>
          <p className="mb-8 text-lg leading-8 text-[#5f554b]">
            {product.description}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#171614]/15 pt-6">
            <div className="text-3xl font-black">
              ${product.price.toLocaleString()}
            </div>
            <button className="rounded-full bg-[#171614] px-6 py-3 text-sm font-bold uppercase tracking-[0.14em] text-[#fffaf0] transition hover:-translate-y-0.5 hover:bg-[#5b241d] focus:outline-none focus:ring-2 focus:ring-[#5b241d] focus:ring-offset-2 focus:ring-offset-[#fffaf0]">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
