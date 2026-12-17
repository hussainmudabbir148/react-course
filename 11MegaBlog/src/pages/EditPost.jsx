import React, {useEffect, useState} from 'react'
import {Container, PostForm} from '../components'
import appwriteService from "../appwrite/config";
import { useNavigate,  useParams } from 'react-router-dom';

function EditPost() {
    const [post, setPosts] = useState(null)
    const {slug} = useParams()
    const navigate = useNavigate()

    useEffect(() => {
        if (slug) {
            appwriteService.getPost(slug).then((post) => {
                if (post) {
                    setPosts(post)
                }
            })
        } else {
            navigate('/')
        }
    }, [slug, navigate])
  return post ? (
    <div className='py-8'>
        <Container>
            <div className="mb-6">
                <p className="text-sm uppercase tracking-[0.35em] text-amber-300">Edit</p>
                <h1 className="mt-2 text-3xl font-bold">Update your post</h1>
            </div>
            <PostForm post={post} />
        </Container>
    </div>
  ) : null
}

export default EditPost