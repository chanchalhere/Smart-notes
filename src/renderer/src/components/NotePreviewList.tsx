import {notesMock} from '@/store/mocks'
import {ComponentProps} from 'react'
import {NotePreview} from './NotePreview'
export const NotePreviewList=({...props}:ComponentProps<'ul'>)=>{
    if(notesMock.length==0){
        return<ul>
        <span>
            Your Notes go here! 
        </span>
        </ul>
    }
    return (
        <ul{...props}>
            {notesMock.map((note)=>(
                 <NotePreview key={note.title+note.lastEditTime}{...note}/>
            ))}
        </ul>
    )
}