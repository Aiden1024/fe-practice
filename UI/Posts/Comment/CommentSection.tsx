import React from 'react'
import CommentListCard from './CommentListCard'
import { Input } from '@heroui/input'
const CommentSection = () => {
  return (
    <div className=' flex flex-col h-full gap-4 justify-between'>
      <div className=' flex flex-col'>
          <CommentListCard />
      </div>
      <Input placeholder="Add a comment..." />
    </div>
  )
}

export default CommentSection
