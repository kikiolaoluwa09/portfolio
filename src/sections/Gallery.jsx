import StackedGallery from '../components/gallery/StackedGallery'
import Section from '../components/ui/Section'
import { galleryImages } from '../data/gallery'

export default function Gallery() {
  return (
    <Section id="gallery" title="Snapshots" subtitle="Lift a card, drag it around, tap to open it">
      <StackedGallery images={galleryImages} />
    </Section>
  )
}
