import gsap from 'gsap'
import { ScrollTrigger, SplitText } from 'gsap/all'


gsap.registerPlugin(ScrollTrigger, SplitText)

export default function App() {
  return (
    <div className='h-[100vh] w-full flex-center'>
      <h1 className='text-2xl text-shadow-blue-900'>ready</h1>
    </div>
  )
}
