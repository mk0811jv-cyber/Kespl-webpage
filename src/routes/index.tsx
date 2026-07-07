import { Link, createFileRoute } from '@tanstack/react-router'
import products from '@/data/products'

export const Route = createFileRoute('/')({
  component: ProductsIndex,
})

function ProductsIndex() {
  return (
    <main className="min-h-screen bg-[#f5f1e8] text-[#171614]">
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-10 md:grid-cols-[1.05fr_0.95fr] md:items-end md:px-10 lg:px-14">
        <div className="pt-10 md:pt-20">
          <p className="mb-5 inline-flex rounded-full border border-[#171614]/20 px-4 py-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#776b5d]">
            Ready for Netlify
          </p>
          <h1 className="max-w-4xl text-5xl font-black leading-[0.9] md:text-7xl lg:text-8xl">
            Ship the first version before the idea cools off.
          </h1>
        </div>
        <div className="border-l border-[#171614]/20 pl-6 md:mb-4">
          <p className="max-w-md text-lg leading-8 text-[#4f473e]">
            A compact TanStack Start storefront scaffold with Netlify deploy
            settings already wired in. Swap the product data, images, and copy
            when the brand details are ready.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 md:px-10 lg:px-14">
        {products.map((product, index) => (
          <div
            key={product.id}
            className={`grid items-stretch gap-8 border-t border-[#171614]/20 py-12 md:grid-cols-[1.1fr_0.9fr] ${
              index % 2 === 1 ? 'md:flex-row-reverse' : ''
            }`}
          >
            <div>
              <Link
                to="/products/$productId"
                params={{
                  productId: product.id.toString(),
                }}
                className="block"
              >
                <div className="aspect-[4/3] w-full">
                  <div className="h-full w-full overflow-hidden rounded-lg border border-[#171614]/15 bg-[#d9cfbf]">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover mix-blend-multiply"
                    />
                  </div>
                </div>
              </Link>
            </div>

            <div className="flex items-center">
              <div className="w-full rounded-lg border border-[#171614]/20 bg-[#fffaf0] p-8 shadow-[12px_12px_0_#171614]">
                <h2 className="mb-4 text-3xl font-black">{product.name}</h2>
                <p className="mb-6 max-w-lg text-lg leading-8 text-[#5f554b]">
                  {product.shortDescription}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="text-3xl font-black">
                    ${product.price.toLocaleString()}
                  </div>
                  <Link
                    to="/products/$productId"
                    params={{
                      productId: product.id.toString(),
                    }}
                    className="rounded-full bg-[#171614] px-5 py-3 text-sm font-bold uppercase tracking-[0.14em] text-[#fffaf0] transition hover:-translate-y-0.5 hover:bg-[#5b241d] focus:outline-none focus:ring-2 focus:ring-[#5b241d] focus:ring-offset-2 focus:ring-offset-[#fffaf0]"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>
    </main>
  )
}
