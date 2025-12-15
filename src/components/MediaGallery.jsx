import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Image, X, ChevronLeft, ChevronRight } from 'lucide-react'

// Default placeholder media items
const defaultMedia = [
  { id: 1, type: 'poster', title: 'Freshkeep Launch Poster', color: 'bg-green-500' },
  { id: 2, type: 'social', title: 'Instagram Post - Tips', color: 'bg-emerald-500' },
  { id: 3, type: 'poster', title: 'Save Money Campaign', color: 'bg-teal-500' },
  { id: 4, type: 'social', title: 'Student Success Story', color: 'bg-green-600' },
  { id: 5, type: 'poster', title: 'Zero Waste Week', color: 'bg-lime-500' },
  { id: 6, type: 'social', title: 'Recipe of the Week', color: 'bg-emerald-600' },
]

export default function MediaGallery({ media = defaultMedia }) {
  const [selectedIndex, setSelectedIndex] = useState(null)
  const [filter, setFilter] = useState('all')

  const filteredMedia = filter === 'all' 
    ? media 
    : media.filter((item) => item.type === filter)

  const openLightbox = (index) => setSelectedIndex(index)
  const closeLightbox = () => setSelectedIndex(null)
  
  const goToPrev = () => {
    setSelectedIndex((prev) => 
      prev === 0 ? filteredMedia.length - 1 : prev - 1
    )
  }
  
  const goToNext = () => {
    setSelectedIndex((prev) => 
      prev === filteredMedia.length - 1 ? 0 : prev + 1
    )
  }

  return (
    <section id="media" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-green-600 dark:text-green-400 font-medium">Gallery</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
            Media & Posters
          </h2>
          <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Explore our campaign materials, social media posts, and promotional content
          </p>
        </motion.div>

        {/* Filter buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex justify-center gap-4 mb-8"
        >
          {['all', 'poster', 'social'].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === type
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {type === 'all' ? 'All' : type === 'poster' ? 'Posters' : 'Social Posts'}
            </button>
          ))}
        </motion.div>

        {/* Gallery grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredMedia.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -5 }}
                onClick={() => openLightbox(index)}
                className="cursor-pointer group"
              >
                <div className={`aspect-square rounded-2xl ${item.color} relative overflow-hidden`}>
                  {item.src ? (
                    <img
                      src={item.src}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Image className="text-white/50" size={48} />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-end">
                    <div className="p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <p className="font-medium">{item.title}</p>
                      <p className="text-sm text-white/70 capitalize">{item.type}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
              onClick={closeLightbox}
            >
              <button
                onClick={(e) => { e.stopPropagation(); closeLightbox() }}
                className="absolute top-4 right-4 p-2 text-white/70 hover:text-white transition-colors"
              >
                <X size={32} />
              </button>
              
              <button
                onClick={(e) => { e.stopPropagation(); goToPrev() }}
                className="absolute left-4 p-2 text-white/70 hover:text-white transition-colors"
              >
                <ChevronLeft size={40} />
              </button>
              
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                className="max-w-4xl max-h-[80vh] mx-4"
                onClick={(e) => e.stopPropagation()}
              >
                <div className={`aspect-square w-96 rounded-2xl ${filteredMedia[selectedIndex]?.color} flex items-center justify-center`}>
                  {filteredMedia[selectedIndex]?.src ? (
                    <img
                      src={filteredMedia[selectedIndex].src}
                      alt={filteredMedia[selectedIndex].title}
                      className="w-full h-full object-contain rounded-2xl"
                    />
                  ) : (
                    <div className="text-center text-white">
                      <Image size={64} className="mx-auto mb-4 opacity-50" />
                      <p className="text-xl font-medium">{filteredMedia[selectedIndex]?.title}</p>
                    </div>
                  )}
                </div>
              </motion.div>
              
              <button
                onClick={(e) => { e.stopPropagation(); goToNext() }}
                className="absolute right-4 p-2 text-white/70 hover:text-white transition-colors"
              >
                <ChevronRight size={40} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
