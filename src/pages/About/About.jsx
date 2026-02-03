
import { AboutHeader } from './AboutHeader/AboutHeader'
import { AboutSection } from './AboutSection/AboutSection'
import { BookSection } from './BookSection/BookSection'

export const About = ({data}) => {
    return(
        <>
            <AboutHeader />
            <AboutSection data={data}/>
            <BookSection />
        </>
    )
}