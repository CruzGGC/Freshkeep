import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Newspaper, Calendar, X, ExternalLink } from 'lucide-react'
import Markdown from 'react-markdown'

// Default press release content in Markdown format (fallback)
const defaultPressRelease = `
Default Press Release
`

export default function PressRelease({ content, date, title, filePath = '/press/500_Mistake.md' }) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [loadedContent, setLoadedContent] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  
  // Load markdown from file
  useEffect(() => {
    if (filePath && !content) {
      setIsLoading(true)
      fetch(filePath)
        .then(res => {
          if (!res.ok) throw new Error('File not found')
          return res.text()
        })
        .then(text => {
          setLoadedContent(text)
          setIsLoading(false)
        })
        .catch(() => {
          // If file doesn't exist, use default
          setLoadedContent(defaultPressRelease)
          setIsLoading(false)
        })
    }
  }, [filePath, content])
  
  // Use provided content, loaded content, or default
  const markdownContent = content || loadedContent || defaultPressRelease

  // Get preview (first ~200 characters, ending at a word boundary)
  const getPreview = (text) => {
    const plainText = text.replace(/[#*_>`-]/g, '').replace(/\n+/g, ' ').trim()
    if (plainText.length <= 200) return plainText
    const preview = plainText.substring(0, 200)
    const lastSpace = preview.lastIndexOf(' ')
    return preview.substring(0, lastSpace) + '...'
  }

  const preview = getPreview(markdownContent)

  return (
    <section id="press" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-green-600 dark:text-green-400 font-medium">News</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
            Press Release
          </h2>
        </motion.div>

        <motion.article
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden"
        >
          {/* Header */}
          <div className="p-6 md:p-8 border-b border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-2 text-green-600 dark:text-green-400 mb-3">
              <Newspaper size={20} />
              <span className="font-medium">Official Press Release</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
              {title || 'Freshkeep Launches to Help Students Save Money'}
            </h3>
            <div className="mt-4 flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
              <div className="flex items-center gap-1">
                <Calendar size={16} />
                <span>{date || 'December 15, 2025'}</span>
              </div>
            </div>
          </div>

          {/* Content Preview */}
          <div className="p-6 md:p-8">
            {isLoading ? (
              <div className="text-gray-500 dark:text-gray-400 animate-pulse">
                Loading press release...
              </div>
            ) : (
              <>
                <div className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  <p>{preview}</p>
                </div>

                {/* Read Full Button */}
                <motion.button
                  onClick={() => setIsModalOpen(true)}
                  className="mt-6 flex items-center gap-2 text-green-600 dark:text-green-400 font-medium hover:text-green-700 dark:hover:text-green-300 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>Read Full Press Release</span>
                  <ExternalLink size={18} />
                </motion.button>
              </>
            )}
          </div>
        </motion.article>

        {/* Full Press Release Modal */}
        <AnimatePresence>
          {isModalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="relative w-full max-w-4xl max-h-[90vh] bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Header */}
                <div className="sticky top-0 z-10 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-green-600 dark:text-green-400 mb-2">
                        <Newspaper size={20} />
                        <span className="font-medium text-sm">Official Press Release</span>
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white pr-8">
                        {title || 'Freshkeep Launches to Help Students Save Money'}
                      </h3>
                      <div className="mt-3 flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                        <Calendar size={16} />
                        <span>{date || 'December 15, 2025'}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => setIsModalOpen(false)}
                      className="flex-shrink-0 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-500 dark:text-gray-400"
                    >
                      <X size={24} />
                    </button>
                  </div>
                </div>

                {/* Modal Content */}
                <div className="overflow-y-auto max-h-[calc(90vh-140px)] p-6 md:p-8">
                  <div className="prose prose-gray dark:prose-invert max-w-none prose-headings:text-gray-900 dark:prose-headings:text-white prose-p:text-gray-700 dark:prose-p:text-gray-300 prose-strong:text-gray-900 dark:prose-strong:text-white prose-blockquote:border-green-500 prose-blockquote:text-gray-600 dark:prose-blockquote:text-gray-400 prose-a:text-green-600 dark:prose-a:text-green-400 prose-hr:border-gray-200 dark:prose-hr:border-gray-700">
                    <Markdown>{markdownContent}</Markdown>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Additional press mentions placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Featured in student publications and sustainability blogs
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-8 opacity-50">
            {['Campus News', 'Student Life', 'Eco Blog', 'Budget Weekly'].map((pub) => (
              <span key={pub} className="text-gray-400 dark:text-gray-500 font-medium">
                {pub}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
