import Header from './components/Header'
import Hero from './components/Hero'
import Introduction from './components/Introduction'
import PressRelease from './components/PressRelease'
import MediaGallery from './components/MediaGallery'
import Footer from './components/Footer'

function App() {
  // You can customize these with your own content
  const introductionContent = null // Set to your introduction text, or leave null for default
  const pressReleaseContent = null // Set to your press release text, or leave null for default
  const pressReleaseTitle = null   // Set to your press release title
  const pressReleaseDate = null    // Set to your press release date

  // Custom media items (optional - uses defaults if not provided)
  // const customMedia = [
  //   { id: 1, type: 'poster', title: 'My Poster', src: '/path/to/image.jpg', color: 'bg-green-500' },
  //   { id: 2, type: 'social', title: 'Instagram Post', src: '/path/to/image.jpg', color: 'bg-emerald-500' },
  // ]

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors">
      <Header />
      <main>
        <Hero />
        <Introduction content={introductionContent} />
        <PressRelease 
          content={pressReleaseContent}
          title={pressReleaseTitle}
          date={pressReleaseDate}
        />
        <MediaGallery />
      </main>
      <Footer />
    </div>
  )
}

export default App
