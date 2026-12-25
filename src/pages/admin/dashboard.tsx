import { useEffect, useState } from 'react'
import { prisma } from '@/prisma/client'

export default function DashboardPage() {
  const [stats, setStats] = useState<{
    totalProperties: number
    activeInsights: number
    totalOpportunities: number
  }>({ totalProperties: 0, activeInsights: 0, totalOpportunities: 0 })

  useEffect(() => {
    ;(async () => {
      const [props, insights, opps] = await Promise.all([
        prisma.property.count(),
        prisma.insightPost.count({ where: { status: 'PUBLISHED' } }),
        prisma.opportunity.count(),
      ])
      setStats({ totalProperties: props, activeInsights: insights, totalOpportunities: opps })
    })()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {/* Property card */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Properties</h3>
          <p className="text-3xl font-bold text-primary-600">{stats.totalProperties}</p>
          <p className="text-sm text-gray-500">Total apartments in the system</p>
        </div>

        {/* Insight card */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Published Insights</h3>
          <p className="text-3xl font-bold text-primary-600">{stats.activeInsights}</p>
          <p className="text-sm text-gray-500">Active blog posts</p>
        </div>

        {/* Opportunity card */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Opportunities</h3>
          <p className="text-3xl font-bold text-primary-600">{stats.totalOpportunities}</p>
          <p className="text-sm text-gray-500">Investment opportunities listed</p>
        </div>
      </div>
    </div>
  )
}