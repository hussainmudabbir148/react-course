import React, {useEffect, useState} from 'react'
import appwriteService from "../appwrite/config";
import {Container, PostCard} from '../components'

function Home() {
    const [posts, setPosts] = useState([])

    useEffect(() => {
        appwriteService.getPosts().then((posts) => {
            if (posts) {
                setPosts(posts.documents)
            }
        })
    }, [])
  
    if (posts.length === 0) {
        return (
            <div className="w-full py-8 mt-4 text-center">
                <Container>
                    <div className="premium-panel mx-auto max-w-2xl rounded-2xl px-6 py-16">
                        <div className="w-full">
                            <p className="mb-3 text-sm uppercase tracking-[0.35em] text-amber-300">BlogVista</p>
                            <h1 className="text-3xl sm:text-4xl font-bold">
                                Read. Learn. Be Inspired.
                            </h1>
                            <p className="mt-4 text-slate-300">Published stories and thoughtful ideas will appear here.</p>
                        </div>
                    </div>
                </Container>
            </div>
        )
    }
    return (
        <div className='w-full py-8'>
            <Container>
                <div className="mb-8 text-center">
                    <p className="text-sm uppercase tracking-[0.35em] text-amber-300">Featured stories</p>
                    <h1 className="mt-2 text-3xl sm:text-4xl font-bold">Explore BlogVista</h1>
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

export default Home