import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { Container, PostCard } from '../components'
import appwriteService from '../appwrite/config'

function MyPosts() {
  const userId = useSelector((state) => state.auth.userData?.$id)
  const [postResult, setPostResult] = useState(null)

  useEffect(() => {
    let cancelled = false

    if (!userId) {
      return () => {
        cancelled = true
      }
    }

    appwriteService.getUserPosts(userId).then((result) => {
      if (cancelled) return

      setPostResult({ userId, result })
    }).catch((loadError) => {
      console.error('Could not load your posts.', loadError)
      if (!cancelled) setPostResult({ userId, error: 'Could not load your posts. Please try again.' })
    })

    return () => {
      cancelled = true
    }
  }, [userId])

  return (
    <div className='w-full py-8'>
      <Container>
        <div className='mb-8'>
          <p className='text-sm uppercase tracking-[0.35em] text-amber-300'>Your library</p>
          <h1 className='mt-2 text-3xl font-bold'>My posts</h1>
        </div>
        {!userId ? (
          <p role='alert' className='text-red-300'>Please log in to view your posts.</p>
        ) : !postResult || postResult.userId !== userId ? (
          <p className='text-slate-300'>Loading your posts...</p>
        ) : postResult.error || !postResult.result ? (
          <p role='alert' className='text-red-300'>
            {postResult.error || 'Could not load your posts. Please try again.'}
          </p>
        ) : postResult.result.documents.length === 0 ? (
          <p className='text-slate-300'>You haven't created any posts yet.</p>
        ) : (
          <div className='grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4'>
            {postResult.result.documents.map((post) => (
              <div key={post.$id} className='h-full'>
                <PostCard {...post} />
              </div>
            ))}
          </div>
        )}
      </Container>
    </div>
  )
}

export default MyPosts