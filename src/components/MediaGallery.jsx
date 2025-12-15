import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Image, X, ChevronLeft, ChevronRight, FileText } from 'lucide-react'

// Media items from the public folder
const defaultMedia = [
  { 
    id: 1, 
    type: 'poster', 
    title: 'Is This Your Wallet?', 
    description: 'Eye-catching campaign poster asking students to reflect on their spending habits and food waste',
    src: '/posters/Cartaz - IS THIS YOUR WALLET.png',
    color: 'bg-green-500' 
  },
  { 
    id: 2, 
    type: 'social', 
    title: 'The Hungry Shopper Safety Check', 
    description: 'Instagram post featuring our hungry shopper safety checklist to prevent impulse purchases',
    src: '/posts/Instagram Post - The Hungry Shopper Safety Check.png',
    color: 'bg-emerald-500' 
  },
  { 
    id: 3, 
    type: 'pamphlet', 
    title: 'Zero Waste Guide', 
    description: 'Informational pamphlet with tips and tricks for reducing food waste and saving money',
    src: '/pamphlets/zerowaste/1.png',
    images: ['/pamphlets/zerowaste/1.png', '/pamphlets/zerowaste/2.png'],
    color: 'bg-teal-500' 
  },
]

export default function MediaGallery({ media = defaultMedia }) {
  const [selectedIndex, setSelectedIndex] = useState(null)
  const [pamphletImageIndex, setPamphletImageIndex] = useState(0)
  const [filter, setFilter] = useState('all')

  const filteredMedia = filter === 'all' 
    ? media 
    : media.filter((item) => item.type === filter)

  const openLightbox = (index) => {
    setSelectedIndex(index)
    setPamphletImageIndex(0) // Reset to first image when opening
  }
  const closeLightbox = () => {
    setSelectedIndex(null)
    setPamphletImageIndex(0)
  }
  
  const goToPrev = () => {
    setSelectedIndex((prev) => 
      prev === 0 ? filteredMedia.length - 1 : prev - 1
    )
    setPamphletImageIndex(0)
  }
  
  const goToNext = () => {
    setSelectedIndex((prev) => 
      prev === filteredMedia.length - 1 ? 0 : prev + 1
    )
    setPamphletImageIndex(0)
  }

  // For pamphlets with multiple images
  const currentItem = selectedIndex !== null ? filteredMedia[selectedIndex] : null
  const hasPamphletImages = currentItem?.images && currentItem.images.length > 1
  const currentImageSrc = hasPamphletImages 
    ? currentItem.images[pamphletImageIndex] 
    : currentItem?.src

  const goToPrevPamphletImage = (e) => {
    e.stopPropagation()
    setPamphletImageIndex((prev) => 
      prev === 0 ? currentItem.images.length - 1 : prev - 1
    )
  }

  const goToNextPamphletImage = (e) => {
    e.stopPropagation()
    setPamphletImageIndex((prev) => 
      prev === currentItem.images.length - 1 ? 0 : prev + 1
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
          className="flex justify-center gap-4 mb-8 flex-wrap"
        >
          {['all', 'poster', 'social', 'pamphlet'].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === type
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {type === 'all' ? 'All' : type === 'poster' ? 'Posters' : type === 'social' ? 'Social Posts' : 'Pamphlets'}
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
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Image className="text-white/50" size={48} />
                    </div>
                  )}
                  
                  {/* Multi-page indicator for pamphlets */}
                  {item.images && item.images.length > 1 && (
                    <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/60 text-white px-2 py-1 rounded-full text-xs font-medium">
                      <FileText size={14} />
                      <span>{item.images.length}</span>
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
                className="absolute top-4 right-4 p-2 text-white/70 hover:text-white transition-colors z-10"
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
                className="max-w-5xl max-h-[90vh] mx-4 flex flex-col overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Image container with pamphlet navigation */}
                <div className="flex-shrink-0 relative">
                  {currentImageSrc ? (
                    <>
                      <motion.img
                        key={currentImageSrc}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3 }}
                        src={currentImageSrc}
                        alt={currentItem.title}
                        className="w-full h-auto max-h-[70vh] object-contain rounded-2xl"
                      />
                      
                      {/* Pamphlet image navigation */}
                      {hasPamphletImages && (
                        <>
                          <button
                            onClick={goToPrevPamphletImage}
                            className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors"
                          >
                            <ChevronLeft size={24} />
                          </button>
                          <button
                            onClick={goToNextPamphletImage}
                            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors"
                          >
                            <ChevronRight size={24} />
                          </button>
                          
                          {/* Image indicator dots */}
                          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                            {currentItem.images.map((_, idx) => (
                              <button
                                key={idx}
                                onClick={(e) => { e.stopPropagation(); setPamphletImageIndex(idx) }}
                                className={`w-3 h-3 rounded-full transition-colors ${
                                  idx === pamphletImageIndex 
                                    ? 'bg-green-500' 
                                    : 'bg-white/50 hover:bg-white/80'
                                }`}
                              />
                            ))}
                          </div>
                        </>
                      )}
                    </>
                  ) : (
                    <div className={`rounded-2xl ${currentItem?.color} p-12 text-center`}>
                      <Image size={64} className="mx-auto mb-4 text-white/50" />
                      <p className="text-xl font-medium text-white">{currentItem?.title}</p>
                    </div>
                  )}
                </div>
                
                {/* Description section */}
                <div className="mt-6 bg-white dark:bg-gray-800 rounded-2xl p-6 text-center flex-shrink-0">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {currentItem?.title}
                  </h3>
                  <span className="inline-block px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-sm font-medium mb-3 capitalize">
                    {currentItem?.type}
                    {hasPamphletImages && ` (${pamphletImageIndex + 1}/${currentItem.images.length})`}
                  </span>
                  {currentItem?.description && (
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {currentItem.description}
                    </p>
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
