import React from 'react'
import appwriteService from "../appwrite/config"
import {Link} from 'react-router-dom'

function PostCard({$id, slug, title, featuredImage}) {
    
  return (
    <Link to={`/post/${slug || $id}`} className='block h-full'>
        <div className='premium-card flex h-full w-full flex-col rounded-2xl p-5'>
            <div className='mb-4 w-full'>
                <img src={appwriteService.getFilePreview(featuredImage)} alt={title}
                className='block rounded-xl' />

            </div>
            <h2 className='mt-auto min-h-[3.5rem] text-xl font-bold text-white'>{title}</h2>
        </div>
    </Link>
  )
}


export default PostCard