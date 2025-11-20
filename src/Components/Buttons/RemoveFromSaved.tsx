//@ts-nocheck
'use client'
import { Trash } from 'lucide-react'
import React from 'react'
import { useSavedJobContext } from '../Contexts/SavedJobContext'

export default function RemoveFromSaved({id} : {id : string}) {
    const {removeFromSave} = useSavedJobContext()
  return (
    <button className='flex items-center p-2' onClick={()=>removeFromSave(id)} ><Trash /></button>
  )
}
