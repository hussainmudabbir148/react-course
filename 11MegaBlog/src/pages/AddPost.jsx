import React from 'react'
import { Container, PostForm } from '../components'

function AddPost() {
  return (
    <div className='py-8'>
        <Container>
            <div className="mb-6">
                <p className="text-sm uppercase tracking-[0.35em] text-amber-300">Create</p>
                <h1 className="mt-2 text-3xl font-bold">Add a new post</h1>
            </div>
            <PostForm />
        </Container>
    </div>
  )
}

export default AddPost