import React from 'react'
import appwriteService from "../appwrite/config"
import {Link} from 'react-router-dom'

function PostCard({$id, slug, title, featuredImage}) {
    
  return (
    <Link to={`/post/${slug || $id}`}>
        <div className='premium-card w-full rounded-2xl p-5'>
            <div className='w-full justify-center mb-4'>
                <img src={appwriteService.getFilePreview(featuredImage)} alt={title}
                className='rounded-xl' />

            </div>
            <h2 className='text-xl font-bold text-white'>{title}</h2>
        </div>
    </Link>
  )
}


export default PostCard