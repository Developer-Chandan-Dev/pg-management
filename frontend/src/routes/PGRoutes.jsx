import { Route, Routes } from 'react-router-dom';
import PGNavbar from '../components/pgs/PGNavbar'
import PGFooter from '../components/pgs/PGFooter'
import PGHome from '../pages/pgs/PGHome'
import PGAbout from '../pages/pgs/PGAbout'
import PGRoomsPage from '../pages/pgs/PGRoomsPage'
import PGGalleryPage from '../pages/pgs/PGGalleryPage'
import PGFacilitiesPage from '../pages/pgs/PGFacilitiesPage'
import PGContactPage from '../pages/pgs/PGContactPage'

const PGRoutes = ()=> {
    return (
        <>
            <PGNavbar />
            <main className="min-h-screen">
                <Routes>
                    <Route path="" element={<PGHome/>} />
                    <Route path="about" element={<PGAbout/>} />
                    <Route path="rooms" element={<PGRoomsPage/>} />
                    <Route path="gallery" element={<PGGalleryPage/>} />
                    <Route path="facilities" element={<PGFacilitiesPage/>} />
                    <Route path="contact-us" element={<PGContactPage/>} />
                </Routes>        
            </main>
            <PGFooter />
        </>
    )
}

export default PGRoutes
