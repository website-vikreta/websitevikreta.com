import '@/app/wv.css'
import '@/components/wv/blog/blog.css'
import { wvFonts } from '@/components/wv/fonts'
import { ScrollProgress } from '@/components/wv/ui'

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`wv wv-shell wv-bl ${wvFonts}`}>
      <ScrollProgress />
      {children}
    </div>
  )
}
