import photo1 from '../assets/PXL_20260916_083512308.jpg'
import photo2 from '../assets/PXL_20260916_110907305.jpg'
import photo3 from '../assets/PXL_20261016_074237602.RAW-01.MP.COVER.jpg'
import photo4 from '../assets/PXL_20261022_140444189.MP.jpg'
import screenshot1 from '../assets/Screenshot_2026-05-21-11-09-29-801_com.google.android.apps.photos (2).jpg'
import screenshot2 from '../assets/Screenshot_20260922-142036~2.jpg'
import Section from '../components/ui/Section'
import StackedGallery from '../components/ui/StackedGallery'

const galleryImages = [
  { src: photo1, alt: 'Snapshot 1' },
  { src: photo2, alt: 'Snapshot 2' },
  { src: photo3, alt: 'Snapshot 3' },
  { src: photo4, alt: 'Snapshot 4' },
  { src: screenshot1, alt: 'Snapshot 5' },
  { src: screenshot2, alt: 'Snapshot 6' },
]

export default function Gallery() {
  return (
    <Section id="gallery" title="Snapshots" subtitle="Hover or tap a card to view">
      <StackedGallery images={galleryImages} />
    </Section>
  )
}
