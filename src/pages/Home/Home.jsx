import { BookSection } from "./BookSection/BookSection"
import { HomeHeader } from "./HomeHeader/HomeHeader"
import { InfoSection } from "./InfoSection/InfoSection"
import { MemoriesSection } from "./MemoriseSection/MemoriesSection"
import { PopularSection } from "./PopularSection/PopularSection"

export const Home = ({data}) => {
    return (
        <>
            <HomeHeader />
            <MemoriesSection />
            <PopularSection data={data}/>
            <InfoSection data={data}/>
            <BookSection />
        </>
    )
}