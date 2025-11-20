import { getUserFromCookies } from '@/helper'
import { redirect } from 'next/navigation'
import React, { ReactNode } from 'react'

export default async function layout({children} : {children : ReactNode}) {
  const user = await getUserFromCookies() 
  if(user) redirect('/')
    
  return (
    <div>{children}</div>
  )
}
