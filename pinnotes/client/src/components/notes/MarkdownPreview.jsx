import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeSanitize from 'rehype-sanitize';

export default function MarkdownPreview({ content, compact = false }) {
  return (
    <div className={`markdown-content ${compact ? 'markdown-compact' : ''}`}>
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSanitize]}>
        {content || '_Henüz içerik eklenmedi._'}
      </ReactMarkdown>
    </div>
  );
}
