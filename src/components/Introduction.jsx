import { motion } from 'motion/react'

export default function Introduction({ content }) {
  return (
    <section id="introduction" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-green-600 dark:text-green-400 font-medium">About Us</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
            Our Mission
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="prose prose-lg dark:prose-invert mx-auto"
        >
          <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 md:p-12 border border-gray-100 dark:border-gray-700">
            {content ? (
              <div className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                {content}
              </div>
            ) : (
              <div className="text-gray-700 dark:text-gray-300 leading-relaxed space-y-4">
                <p>
                  <strong className="text-gray-900 dark:text-white">Freshkeep</strong> is a dedicated service that turns student kitchens into savings accounts. We specialize in preventing food waste, curbing impulse purchases, and teaching consumers how to maximize their grocery budgets.
                </p>
                <p>
                  While our principles apply to everyone, our core focus is empowering university students to take control of their kitchen and their wallet. We believe that <span className="text-green-600 dark:text-green-400 font-semibold">financial freedom starts with smarter consumption</span>.
                </p>
                <p>
                  Through practical tips, community support, and innovative tools, we help you transform the way you think about food—from purchase to plate.
                </p>
              </div>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
        >
          {[
            { value: '50%', label: 'Less Food Waste' },
            { value: '$200+', label: 'Monthly Savings' },
            { value: '10K+', label: 'Students Helped' },
            { value: '4.9★', label: 'User Rating' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
            >
              <div className="text-3xl md:text-4xl font-bold text-green-600 dark:text-green-400">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
