import { BookSection } from './BookSection/BookSection'
import { ExperienceSection } from './experienceSection/experienceSection'
import { ReviewHeader } from './ReviewHeader/ReviewHeader'

export const Review = ({data}) => {
    return(
        <>
        <ReviewHeader />
        <ExperienceSection data={data}/>
        <BookSection />
        </>
    )
}