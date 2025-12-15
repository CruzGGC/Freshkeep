# Freshkeep Media Setup Guide

## 📁 File Structure

### Logo
Place your logo here:
```
/home/cruz/Freshkeep/public/logo.png
```
The logo will automatically appear in the header. If the file is not found, it will fallback to the green "F" icon.

### Media Files (Posters, Posts, Pamphlets)
Organize your files into separate folders by type:
```
/home/cruz/Freshkeep/public/media/
├── posters/
│   ├── launch.jpg
│   ├── savings-campaign.png
│   └── zero-waste-week.jpg
├── posts/
│   ├── instagram-tips.jpg
│   ├── twitter-recipe.png
│   └── facebook-success-story.jpg
└── pamphlets/
    ├── welcome-guide.jpg
    ├── budget-tips.png
    └── food-waste-facts.jpg
```

## 🖼️ Adding Your Media to the Gallery

Open `src/App.jsx` and uncomment/modify the media section:

```jsx
function App() {
  // Custom media items
  const customMedia = [
    {
      id: 1,
      type: 'poster',
      title: 'Freshkeep Launch Poster',
      description: 'Official launch campaign poster introducing Freshkeep to students',
      src: '/media/posters/launch.jpg',
      color: 'bg-green-500'
    },
    {
      id: 2,
      type: 'social',
      title: 'Instagram Tips',
      description: 'Social media post sharing grocery shopping tips for students',
      src: '/media/posts/instagram-tips.jpg',
      color: 'bg-emerald-500'
    },
    {
      id: 3,
      type: 'poster',
      title: 'Save Money Campaign',
      description: 'Campaign highlighting how students can save $200+ monthly',
      src: '/media/posters/savings-campaign.png',
      color: 'bg-teal-500'
    },
    {
      id: 4,
      type: 'pamphlet',
      title: 'Welcome Pamphlet',
      description: 'Information pamphlet distributed on campus',
      src: '/media/pamphlets/welcome-guide.jpg',
      color: 'bg-lime-500'
    },
  ]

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
        <MediaGallery media={customMedia} />  {/* Pass your custom media here */}
      </main>
      <Footer />
    </div>
  )
}
```

## 📝 Media Object Properties

Each media item should have:
- `id` (number): Unique identifier
- `type` (string): 'poster', 'social', or 'pamphlet' (used for filtering)
- `title` (string): Name of the media
- `description` (string): Description shown when clicked in lightbox
- `src` (string): Path to the image file (relative to public folder)
- `color` (string): Tailwind background color class (fallback if image fails)

## 🎨 Recommended Image Sizes

- **Posters**: 1080x1350px or 1080x1920px
- **Social Posts**: 1080x1080px (square)
- **Pamphlets**: 1080x1350px or scan resolution

Supported formats: JPG, PNG, WebP

## � Folder Organization

- **`/media/posters/`** - Physical posters for campus, events, bulletin boards
- **`/media/posts/`** - Social media content (Instagram, Twitter, Facebook, etc.)
- **`/media/pamphlets/`** - Printed flyers, brochures, handouts

This organization makes it easy to:
- Find specific types of media quickly
- Manage different content categories
- Filter and display them separately in the gallery

## 💡 Tips

1. Keep image file sizes under 2MB for fast loading
2. Use descriptive filenames: `zero-waste-week.jpg` instead of `img1.jpg`
3. The gallery supports filtering by type (poster/social/pamphlet)
4. Clicking any media opens a lightbox with the image and description
5. Users can navigate between images using arrow buttons in the lightbox
