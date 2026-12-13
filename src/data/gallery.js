import showFloor from '../assets/images/gallery/show-floor.webp'
import showFloorThumb from '../assets/images/gallery/show-floor-thumb.webp'
import vendorTables from '../assets/images/gallery/vendor-tables.webp'
import vendorTablesThumb from '../assets/images/gallery/vendor-tables-thumb.webp'
import dealerShowcase from '../assets/images/gallery/dealer-showcase.webp'
import dealerShowcaseThumb from '../assets/images/gallery/dealer-showcase-thumb.webp'
import collectorBrowsing from '../assets/images/gallery/collector-browsing.webp'
import collectorBrowsingThumb from '../assets/images/gallery/collector-browsing-thumb.webp'
import vintageSlabs from '../assets/images/gallery/vintage-slabs.webp'
import vintageSlabsThumb from '../assets/images/gallery/vintage-slabs-thumb.webp'
import organizers from '../assets/images/gallery/organizers.webp'
import organizersThumb from '../assets/images/gallery/organizers-thumb.webp'
import flyer from '../assets/images/gallery/holiday-flyer.webp'
import flyerThumb from '../assets/images/gallery/holiday-flyer-thumb.webp'
import clipPreview from '../assets/videos/gallery-clip-preview.webm'
import clipFull from '../assets/videos/hero-mobile.webm'
import clipPoster from '../assets/images/gallery/show-clip-poster.webp'

// thumb: small tile image (under 120 KB). full: loaded only when a visitor enlarges it.
export const gallery = [
  { type: 'image', thumb: showFloorThumb, full: showFloor, width: 712, height: 590, alt: 'Collectors browsing vendor tables across the show floor' },
  { type: 'video', thumb: clipPoster, preview: clipPreview, full: clipFull, width: 480, height: 854, alt: 'Short video walking through a busy Brooklyn Card Show' },
  { type: 'image', thumb: vintageSlabsThumb, full: vintageSlabs, width: 1280, height: 853, alt: 'Graded vintage baseball cards lined up in a dealer case' },
  { type: 'image', thumb: vendorTablesThumb, full: vendorTables, width: 696, height: 727, alt: 'Vendors seated behind glass display cases of cards' },
  { type: 'image', thumb: organizersThumb, full: organizers, width: 964, height: 1280, alt: 'The organizers in front of The Brooklyn Card Show backdrop' },
  { type: 'image', thumb: dealerShowcaseThumb, full: dealerShowcase, width: 677, height: 737, alt: 'A dealer sorting cards at an official dealer booth' },
  { type: 'image', thumb: collectorBrowsingThumb, full: collectorBrowsing, width: 717, height: 757, alt: 'A vendor standing behind a table of card boxes as collectors look through them' },
  { type: 'image', thumb: flyerThumb, full: flyer, width: 447, height: 447, alt: 'Holiday show flyer for The Brooklyn Card Show at St. Patrick\'s Academy' },
]
