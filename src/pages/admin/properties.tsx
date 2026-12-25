import useSWR from 'swr'
import { prisma } from '@/prisma/client'

function useProperties() {
  const { data, error } = useSWR('/api/public/properties', fetcher)
  return { properties: data as any, isLoading: !data && !error, isError: error }
}

function fetcher(url: string) {
  return fetch(url).then((res) => res.json())
}

export default function PropertiesPage() {
  const { properties, isLoading, isError } = useProperties()

  if (isLoading) return <p>Loading properties…</p>
  if (isError) return <p className="text-red-600">Failed to load properties.</p>

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Properties</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {properties.map((p: any) => (
          <div
            key={p.id}
            className="bg-gray-50 rounded-lg p-4 hover:bg-white transition"
          >
            <h3 className="text-semibold">{p.name}</h3>
            <p className="text-sm text-gray-500">{p.area}, {p.city}</p>
            <p className="text-sm">{p.bedrooms} bed | {p.bathrooms} bath | {p.sizeSqM} m²</p>
            <p className="text-primary-600 font-medium">₦{p.baseNightlyPrice.toLocaleString()}</p>
            <a
              href={`/property/${p.slug}`}
              className="mt-2 text-primary-600 underline"
            >
              View on site
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}