import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

// Diagrams: put an image (![alt](/art/diagram.svg)) or an ASCII diagram in a code block.
export default function Markdown({ children }: { children: string }) {
  return <div className="md"><ReactMarkdown remarkPlugins={[remarkGfm]}>{children}</ReactMarkdown></div>
}
