import StackedGallery from '../components/gallery/StackedGallery'
import Section from '../components/ui/Section'
import { galleryImages } from '../data/gallery'

export default function Gallery() {
  return (
    <Section id="gallery" title="Snapshots" subtitle="Hover to fan the deck, tap a card to open it">
      <StackedGallery images={galleryImages} />
    </Section>
  )
}
