
import { MenuHeader } from './MenuHeader/MenuHeader'
import { Starter } from './Starter/Starter'
import './Menu.css'
import { BowlsSection } from './BowlsSection/BowlsSection'
import { SushiSection } from './SushiSection/SushiSection'
import { DrinksSection } from './DrinksSection/DrinksSection'
import { BookSection } from './BookSection/BookSection'

export const Menu = ({data}) => {
    return(
        <>
            <MenuHeader />
            <Starter data={data}/>
            <BowlsSection data={data}/>
            <SushiSection data={data}/>
            <DrinksSection data={data}/>
            <BookSection />
        </>
    )
}