import { saveNoteAtom, selectedNoteAtom } from '@renderer/store'
/*import { autoSavingTime } from '@shared/constants'*/
import { NoteContent } from '@shared/models'
import { Editor } from '@tiptap/react'
import { useAtomValue, useSetAtom } from 'jotai'
import { throttle } from 'lodash'
import { useRef } from 'react'

export const useMarkdownEditor = () => {
  const selectedNote = useAtomValue(selectedNoteAtom)
  const saveNote = useSetAtom(saveNoteAtom)
  const editorRef = useRef<Editor | null>(null)

  const handleAutoSaving = throttle(
    async () => {
      if (!selectedNote || !editorRef.current) return

      const content = editorRef.current.getHTML() // or getJSON() if you want structured content

      console.info('Auto saving:', selectedNote.title)

      await saveNote(content as unknown as NoteContent)
    },
    /*autoSavingTime,*/
    { leading: false, trailing: true }
  )

  const handleBlur = async () => {
    if (!selectedNote || !editorRef.current) return

    handleAutoSaving.cancel()

    const content = editorRef.current.getHTML()
    await saveNote(content as unknown as NoteContent)
  }

  return {
    editorRef,
    selectedNote,
    handleAutoSaving,
    handleBlur
  }
}