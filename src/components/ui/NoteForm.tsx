import React, { useState } from 'react'
import { Input } from './input'
import { Button } from './button'
import { db } from '@/lib/firebase'
import { collection ,addDoc,serverTimestamp} from 'firebase/firestore'
import toast from 'react-hot-toast';

const NoteForm = () => {

    const [notes,setNotes]=useState("")
    const [loading,setLoading]=useState(false)
    const handleSubmit=async()=>{
      if(!notes.trim()){
        toast.error("Please fill the note")
      
    }
    else{
           setLoading(true)
    await addDoc(collection(db,"notes"),{
        content:notes,
        createdAt:serverTimestamp()


    })

    setNotes("")
    setLoading(false)
    toast.success("Note Added Successfully")
    }
    
   
    }
  return (
    <div className='space-y-2'>
      <Input placeholder='Type your note...'
      value={notes}
      onChange={(e)=> setNotes(e.target.value)}
      maxLength={50}
      />
      <div className='flex justify-between text-xs text-gray-500'>
   <span>{notes.length}/50</span>
      </div>
    <Button className='w-full mt-3'onClick={handleSubmit} disabled={loading} >
       {loading?"Saving...":"Save Note"
    }
    </Button>
    </div>
  )
}

export default NoteForm
