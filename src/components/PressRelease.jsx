import { motion } from 'motion/react'
import { Newspaper, Calendar, ExternalLink } from 'lucide-react'

export default function PressRelease({ content, date, title }) {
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

          {/* Content */}
          <div className="p-6 md:p-8">
            {content ? (
              <div className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                {content}
              </div>
            ) : (
              <div className="text-gray-700 dark:text-gray-300 leading-relaxed space-y-4">
                <p>
                  <strong>FOR IMMEDIATE RELEASE</strong>
                </p>
                <p>
                  <strong>Freshkeep Introduces Revolutionary Platform to Combat Food Waste Among University Students</strong>
                </p>
                <p>
                  Today marks the official launch of Freshkeep, an innovative service designed to transform the way university students manage their kitchens and budgets. With rising living costs and increasing awareness of environmental sustainability, Freshkeep addresses a critical need in the student community.
                </p>
                <p>
                  "We recognized that students often struggle with food waste and overspending on groceries," said the Freshkeep team. "Our mission is to provide practical, accessible solutions that help young people build healthy financial habits while reducing their environmental footprint."
                </p>
                <p>
                  The platform offers meal planning tools, budget tracking, and educational resources specifically tailored for student lifestyles. Early users have reported saving an average of $200 per month on their grocery bills.
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 pt-4 border-t border-gray-100 dark:border-gray-700">
                  For more information, please contact us at press@freshkeep.com
                </p>
              </div>
            )}
          </div>
        </motion.article>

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
