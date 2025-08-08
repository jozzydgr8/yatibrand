import { Footer } from "../../shared/Footer"
import { About } from "./Component/About"
import { Advert } from "./Component/Advert"
import { Choose } from "./Component/Choose"
import { FemaleWearMarquee } from "./Component/FemaleWearMarquee"
import { Header } from "./Component/Header"
import { HeaderProductMarquee } from "./Component/HeaderProductMarquee"

export const HomePage = ()=>{
    return(
        <>
            <Header/>
            <HeaderProductMarquee/>
            <Advert/>
            <FemaleWearMarquee/>
            <About/>
            <Choose/>
            <Footer/>
        </>
    )
}