export const PHONE="0161 555 0198";
export const TEL="tel:01615550198";
export const SERVICES=[
{id:"boiler-repair",name:"Boiler repair",min:85,max:180,copy:"Get your heating and hot water back. Fault finding and practical repairs."},
{id:"boiler-installation",name:"Boiler installation",min:1800,max:3200,copy:"Replace an old boiler with a suitable new system. Clear installation options."},
{id:"leak-detection",name:"Leak detection",min:95,max:220,copy:"Find hidden leaks and prevent further damage. Targeted investigation and repairs."},
{id:"bathroom-fitting",name:"Bathroom fitting",min:1200,max:3500,copy:"Refresh your bathroom with practical fittings. Installation planned around your home."},
{id:"central-heating",name:"Central heating",min:120,max:350,copy:"Restore warmth and improve heating performance. Radiators, controls and checks."},
{id:"blocked-drains",name:"Blocked drains",min:90,max:210,copy:"Clear troublesome blockages and restore flow. Help for household drains."}] as const;
export const PROPERTIES={flat:1,terraced:1.05,semi:1.1,detached:1.2} as const;
export const URGENCIES={standard:1,next:1.2,emergency:1.5} as const;
export const TIMES=["As soon as possible","Morning","Afternoon","Evening","Flexible"] as const;
export const money=(n:number)=>new Intl.NumberFormat("en-GB",{style:"currency",currency:"GBP",maximumFractionDigits:0}).format(n);
