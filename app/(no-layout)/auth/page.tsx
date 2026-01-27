'use client'
import { useRouter } from 'next/navigation'
import React from 'react'
import { Input, } from '@heroui/input'
import { Button } from '@heroui/button'

const AuthPage = () => {

  const router = useRouter()
  return (
    <div className=' flex flex-col items-center h-3/4 justify-center w-full  '>
      <div className=' max-w-lg gap-8 flex flex-col w-full  p-10 bg-white rounded-medium shadow-medium'>
        <h1 className=' text-2xl font-bold'>Sign In</h1>
        <Input type="email" label="Email" />
        <Input type="password" label="Password" />
        <Button color='primary' onPress={() => router.push("/")}>Sign In</Button>
      </div>
    </div>
  )
}

export default AuthPage
