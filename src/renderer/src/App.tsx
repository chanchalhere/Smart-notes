import Editor from './components/MarkDownEditor'
import { Content, RootLayout, Sidebar,NotePreviewList} from '@/components'
import {ActionButtonsRow} from './components/ActionButtonsRow'
const App=()=>{
  return (
  <RootLayout>
    <Sidebar className="bg-gray-200 text-black">
      <ActionButtonsRow className="flex justify-between mt-1"/>
      <NotePreviewList className="mt-3 space-y-1" />
      </Sidebar> 
  <Content className="border-l bg-zinc-900/50 border-l-white/20">
  <Editor />
  </Content>
  </RootLayout>
  )
}
export default App








