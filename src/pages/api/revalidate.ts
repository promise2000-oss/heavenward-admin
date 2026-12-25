import type { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // Only allow revalidation if the secret matches
  const secret = req.query.secret as string | undefined
  if (secret !== process.env.NEXT_PUBLIC_REVALIDATE_SECRET) {
    return res.status(401).json({ message: 'Invalid secret' })
  }

  const slug = req.query.slug as string | undefined
  if (!slug) {
    return res.status(400).json({ message: 'Missing slug' })
  }

  // Revalidate the page for the given slug
  try {
    await res revalidate(`/property/${slug}`)
    return res.json({ revalidated: true, slug })
  } catch (err) {
    // If error, Next.js will continue, but you can return error details
    return res.status(500).json({ message: 'Failed to revalidate', error: err })
  }
}