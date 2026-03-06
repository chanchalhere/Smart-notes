import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { useMarkdownEditor } from '@/hooks/useMarkdownEditor'

export default function Editor() {
  const { editorRef, handleAutoSaving, handleBlur } = useMarkdownEditor()

  const editor = useEditor({
    extensions: [StarterKit],
    content: '<p>Welcome! Your notes go here</p>',
    onUpdate: ({ editor }) => {
      editorRef.current = editor // attach TipTap editor instance to hook
      handleAutoSaving()          // auto-save on content change
    },
    onBlur: ({ editor }) => {
      editorRef.current = editor
      handleBlur()               // save immediately on blur
    }
  })

  return (
    <div className="p-4 border">
      <EditorContent editor={editor} />
    </div>
  )
}








/*import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'

export default function Editor() {
  const editor = useEditor({
    extensions: [StarterKit],
    content: '<p>Welcome  Your notes go here</p>',
  })

  return (
    <div className="p-4">
      <EditorContent editor={editor} />
    </div>
  )
}*/ 