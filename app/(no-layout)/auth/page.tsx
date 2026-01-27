'use client'
import { useRouter } from 'next/navigation'
import React from 'react'
import { Input, } from '@heroui/input'
import { Button } from '@heroui/button'
import PassInput from '@/UI/PassInput'
import { RxChevronRight } from "react-icons/rx";
const AuthPage = () => {

  const router = useRouter()
  return (
    <div className=' flex flex-col items-center h-3/4 justify-center w-full  '>
      <div className=' max-w-lg gap-8 flex flex-col w-full  p-10 bg-background  rounded-medium shadow-medium'>
        <h1 className=' text-4xl '>Welcome, buddy.</h1>
        <Input type="email" label="Email" />
        <PassInput label="Password" />
        <div className=' flex gap-4 w-full'>
          <Button color='primary' className=' group' fullWidth onPress={() => router.push("/")}>
            <><h2 className=' group-hover:opacity-0 duration-150'>Sign In</h2>
              <RxChevronRight className=' text-xl group-hover:-translate-x-8 duration-150' />
            </>

          </Button>
          <Button color='primary' variant='light' fullWidth>Register</Button>
        </div>
      </div>
    </div>
  )
}

export default AuthPage
