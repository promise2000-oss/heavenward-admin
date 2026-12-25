import useSWR from 'swr'
import { prisma } from '@/prisma/client'

function useSWR(url: string, fallback: any) {
  const { data, error } = useSWR(url, fetcher)
  return { data, isLoading: !data && !error, isError: error }
}

function fetcher(url: string) {
  return fetch(url).then((res) => res.json())
}

export default function OpportunitiesPage() {
  const { data: opps, isLoading, isError } = useSWR('/api/public/properties', []) // reuse property API for now; later will have own endpoint

  if (isLoading) return <p>Loading opportunities…</p>
  if (isError) return <p className="text-red-600">Failed to load opportunities.</p>

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Opportunities</h2>
      {opps.map((p: any) => (
        <div key={p.id} className="border-b pb-3 mb-3">
          <h3 className="text-semibold">{p.name}</h3>
          <p className="text-sm text-gray-500">{p.area}, {p.city}</p>
          <p className="text-primary-600 font-medium">₦{p.baseNightlyPrice?.toLocaleString() ?? '—'}</p>
        </div>
      ))}
      {isLoading ? <p>Loading…</p> : ''}
    </div>
  )
}