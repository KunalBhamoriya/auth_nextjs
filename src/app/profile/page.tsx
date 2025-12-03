'use client'
import React,{useEffect, useState} from 'react'
import axios from 'axios'
import Link from 'next/link'
import { toast } from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import { get } from 'http'

export default function ProfilePage() {

  const router = useRouter()

  const [data, setData] = useState("nothing")

  const getUserDetails = async () => {
    const res = await axios.post("/api/users/me")
    console.log(res.data.data._id)
    setData(res.data.data._id)
  }

  const logout = async () => {
    try{
      await axios.get("/api/users/logout")
      toast.success("Logout successful")
      router.push("/login")

    } catch (error: any) {
      console.log(error.response.data)
      toast.error(error.message)
    }
  }

  return (
    <div className='flex flex-col items-center justify-center min-h-screen py-2'>
      <h1>Profile page</h1>
      <hr />
      <h2>{data === "nothing" ? "Nothing" : 
        <Link href={`/profile/${data}`}>
          {data}
        </Link>}
      </h2>
      <hr />
      <button 
        onClick={logout}
        className='bg-blue-500 mt-4 hover:bg-blue-700 text-white font-bold p-2 rounded'> 
          Logout
      </button>
      <button 
        onClick={getUserDetails}
        className='bg-teal-500 mt-4 hover:bg-teal-700 text-white font-bold p-2 rounded'> 
          Get user details
      </button>
    </div>
  )
}
