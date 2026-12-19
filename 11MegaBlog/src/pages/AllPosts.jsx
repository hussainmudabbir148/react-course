import React, {useState, useEffect} from 'react'
import { Container, PostCard } from '../components'
import appwriteService from "../appwrite/config";

function AllPosts() {
    const [posts, setPosts] = useState([])
    useEffect(() => {
        appwriteService.getPosts().then((posts) => {
            if (posts) setPosts(posts.documents)
        })
    }, [])
  return (
    <div className='w-full py-8'>
        <Container>
            <div className="mb-8">
                <p className="text-sm uppercase tracking-[0.35em] text-amber-300">Library</p>
                <h1 className="mt-2 text-3xl font-bold">All posts</h1>
            </div>
            <div className='grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4'>
                {posts.map((post) => (
                    <div key={post.$id} className='h-full'>
                        <PostCard {...post} />
                    </div>
                ))}
            </div>
            </Container>
    </div>
  )
}

export default AllPosts