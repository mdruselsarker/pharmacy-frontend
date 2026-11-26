import { notFound } from 'next/navigation'
import ProductDetail from '@/components/ProductDetail'
import { getProductBySlug, products } from '@/lib/catalog'

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const product = getProductBySlug(slug)
  return product
    ? { title: `${product.name} | PharmaEasy`, description: product.description }
    : { title: 'Product not found | PharmaEasy' }
}

export default async function ProductPage({ params }) {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) notFound()
  return <ProductDetail product={product} />
}