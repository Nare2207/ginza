
import { ContactHeader } from './ContactHeader/ContactHeader'
import { MapSection } from './MapSection/MapSection'
import { ReservationSection } from './ReservationSection/ReservationSection'
export const Contact = ({data}) => {
    return(
        <>
            <ContactHeader />
            <ReservationSection data={data}/>
            <MapSection />
        </>
    )
}