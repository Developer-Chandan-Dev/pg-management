import PGHeroSection from '../../components/pgs/PGHeroSection'
import PGAboutSection from '../../components/pgs/PGAboutSection'
import PGRoomAvailabilitySection from '../../components/pgs/PGRoomAvailabilitySection'
import PGFacilitiesSection from '../../components/pgs/PGFacilitiesSection'
import PGTestimonialsSection from '../../components/pgs/PGTestimonialsSection'
import PGCTASection from '../../components/pgs/PGCTASection'

const PGHome = () => {
  return (
    <div className="w-full">
      <PGHeroSection />
      <PGAboutSection />
      <PGRoomAvailabilitySection />
      <PGFacilitiesSection />
      <PGTestimonialsSection />
      <PGCTASection />
    </div>
  )
}

export default PGHome
