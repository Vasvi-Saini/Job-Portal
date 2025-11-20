//@ts-nocheck
import prismaClient from '@/app/services/prisma';
import JobCard from '@/Components/Cards/JobCard';
import { getUserFromCookies } from '@/helper'
import React from 'react'

export default async function Page() {
  const user = getUserFromCookies();
  if(!user){
    return(
      <div>
        No user found
      </div>
    )
  }
  const applications = await prismaClient.application.findMany({
    where  : {
      user_id : user.id
    },
    include : {    // company include krni h toh  include likdo nested m
      job : true
    }
  })

  if(!applications.length){
    return (
      <div className="text-center text-5xl font-bold p-5">
        No application found
      </div>
    )
  }

  const len = applications.length;
  return (
    <div>

      <h1 className=' text-2xl font-bold p-5'>Your applications({len})</h1>
      <div className='flex flex-col gap-3 ml-3 mr-5'>
        {
          applications.map((appl)=>{
           return (
             
              <div key={appl.id} >
                <JobCard job={appl.job} isAppliedJobsPage />
              </div>
           
           )
          })
        }
      </div>
    </div>
  )
}
           
 {/* <h2>{appl.job.title}</h2>      */}
  {/* kyuki hmne findmany krke job include krdi thi */}

              