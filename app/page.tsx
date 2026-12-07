import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { EmergencyStrip } from "@/components/sections/emergency-strip";
import { Services } from "@/components/sections/services";
import { QuoteEstimator } from "@/components/sections/quote-estimator";
import { PostcodeChecker } from "@/components/sections/postcode-checker";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Reviews } from "@/components/sections/reviews";
import { Faq } from "@/components/sections/faq";
import { QuoteForm } from "@/components/sections/quote-form";
import { Footer } from "@/components/sections/footer";
import { MobileActionBar } from "@/components/mobile-action-bar";
export default function Page(){const schema={"@context":"https://schema.org","@type":"Plumber",name:"Northline Plumbing & Heating",telephone:"+441615550198",areaServed:{"@type":"AdministrativeArea",name:"Greater Manchester"},description:"Fictional portfolio concept"};return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/><Header/><main id="home"><Hero/><EmergencyStrip/><Services/><QuoteEstimator/><PostcodeChecker/><HowItWorks/><Reviews/><Faq/><QuoteForm/></main><Footer/><MobileActionBar/></>;}
