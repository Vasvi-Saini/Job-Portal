//@ts-nocheck
'use client'
import { Button } from '@radix-ui/themes'
import React, { useState } from 'react'
import JobApplyButton from './JobApplyButton'
import { Openings } from '../../../generated/prisma'
import { toast } from 'sonner'

export default function JobApplyDeleteBtn({hasApplied = false, job} : {
    hasApplied : boolean,
    job : Openings
}) {
    const [userHasApplied, setUserHasApplied] = useState(hasApplied)
    async function handleDelete(e : Event){
        e.stopPropagation()
        try {
          
            const res = await fetch("/api/job/apply/" + job.id, {
                method : "DELETE"
            })
            
            const data = await res.json();
           
            if(data.success){
                setUserHasApplied(false)
                toast("Deleted Successfully!..x")
            }
             else{
                toast('failed to delete the application')
             }
        } 
        catch (error) {
             toast('failed to delete the application sssss' , error)
        }
        
    }
  return (
    <div>
         {userHasApplied ? <Button onClick={handleDelete}>Delete Application</Button>  : <JobApplyButton job={job} setUserHasApplied={setUserHasApplied} userHasApplied={userHasApplied}/>}
    </div>
  )
}
