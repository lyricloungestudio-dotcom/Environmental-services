export type Category = 'Furniture'|'Mattresses'|'Appliances'|'Garden'|'Builders’ waste'|'Upholstery & foam'|'Liquids';
export type Item = {id:string; name:string; description:string; category:Category; price:number|null; art:string; colour:string; review?:boolean; label?:string; keywords?:string};
export const items:Item[] = [
 {id:'sofa-2',name:'Two-seater sofa',description:'A little more space in your living room.',category:'Furniture',price:85,art:'sofa',colour:'peach',review:true,label:'Popular',keywords:'pops upholstery foam couch'},
 {id:'mattress-double',name:'Double mattress',description:'One standard double mattress.',category:'Mattresses',price:45,art:'mattress',colour:'blue',label:'Popular',keywords:'bed matters'},
 {id:'cabinet',name:'Cabinet or chest of drawers',description:'Up to 1.2 m wide. Empty before collection.',category:'Furniture',price:40,art:'cabinet',colour:'sand',keywords:'cabnet cupboard wardrobe furniture'},
 {id:'household-bag',name:'Household waste bag',description:'One tied standard bag, up to 10 kg.',category:'Furniture',price:12,art:'bag',colour:'sage',keywords:'rubbish bin bags general domestic'},
 {id:'sofa-3',name:'Three-seater sofa',description:'Standard size. Corner sofas by enquiry.',category:'Furniture',price:110,art:'sofa',colour:'sage',review:true,keywords:'pops upholstery couch'},
 {id:'armchair',name:'Armchair',description:'One upholstered chair. Handling checked.',category:'Upholstery & foam',price:50,art:'chair',colour:'peach',review:true,keywords:'pops soft seating foam'},
 {id:'mattress-single',name:'Single mattress',description:'One standard single mattress.',category:'Mattresses',price:30,art:'mattress',colour:'blue'},
 {id:'mattress-king',name:'King-size mattress',description:'One standard king-size mattress.',category:'Mattresses',price:55,art:'mattress',colour:'blue'},
 {id:'washing-machine',name:'Washing machine',description:'Disconnected, drained and ready to move.',category:'Appliances',price:45,art:'washer',colour:'blue',keywords:'white goods appliance'},
 {id:'fridge',name:'Fridge or freezer',description:'Domestic size. Specialist handling checked.',category:'Appliances',price:65,art:'fridge',colour:'sand',review:true},
 {id:'garden-bag',name:'Garden waste bag',description:'Bagged cuttings and leaves, up to 10 kg.',category:'Garden',price:10,art:'garden',colour:'sage',keywords:'green waste gardening'},
 {id:'garden-chair',name:'Garden chair',description:'One non-upholstered outdoor chair.',category:'Garden',price:15,art:'garden-chair',colour:'sand'},
 {id:'rubble-sack',name:'Rubble sack',description:'One securely bagged sack, up to 20 kg.',category:'Builders’ waste',price:12,art:'rubble',colour:'sand',keywords:'bricks concrete building rubble'},
 {id:'timber',name:'Timber bundle',description:'Up to 1 m³ of untreated timber, 100 kg max.',category:'Builders’ waste',price:35,art:'timber',colour:'peach',keywords:'wood builders building'},
 {id:'desk',name:'Desk or table',description:'One standard desk or small dining table.',category:'Furniture',price:40,art:'desk',colour:'sand',keywords:'office commercial'},
 {id:'office-chair',name:'Office chair',description:'One chair. Upholstery handling checked.',category:'Upholstery & foam',price:25,art:'chair',colour:'blue',review:true,keywords:'commercial pops'},
 {id:'foam',name:'Loose foam & soft furnishings',description:'Tell us the material, condition and amount.',category:'Upholstery & foam',price:null,art:'foam',colour:'peach',review:true,label:'Enquiry only',keywords:'pops cushions upholstery'},
 {id:'liquids',name:'Paint, oils & other liquids',description:'Assessment needed before acceptance.',category:'Liquids',price:null,art:'liquids',colour:'blue',review:true,label:'Enquiry only',keywords:'chemicals liquid paint oil'}
];
export const categories = ['All items','Furniture','Mattresses','Appliances','Garden','Builders’ waste','Upholstery & foam','Liquids'] as const;
export const packages = [
 {id:'household-package',name:'The household package',tag:'A fresh start at home',description:'The bulky bits and the little bits, in one collection.',price:149,original:173,art:'house',includes:['1 two-seater sofa','1 cabinet or chest of drawers','4 household waste bags'],review:true},
 {id:'builders-package',name:'The builders package',tag:'Clear site. Clear mind.',description:'Finish the job with a clear workspace.',price:129,original:155,art:'rubble',includes:['10 rubble sacks, up to 20 kg each','1 untreated timber bundle','Up to 1 m³ timber, 100 kg max'],review:false},
 {id:'office-package',name:'The small office package',tag:'Make room for what’s next',description:'A tidy change for your working space.',price:149,original:170,art:'desk',includes:['2 standard desks','2 office chairs','1 cabinet or chest of drawers'],review:true}
];
export type Basket = Record<string,number>;
export const purchasable = [...items.filter(i=>i.price!==null),...packages];
export function cleanBasket(value:unknown):Basket {
 if(!value||typeof value!=='object'||Array.isArray(value))return {};
 return Object.fromEntries(Object.entries(value).filter(([id,q])=>purchasable.some(i=>i.id===id)&&Number.isInteger(q)&&q>0&&q<=20));
}
export function basketTotals(basket:Basket){
 const lines=Object.entries(cleanBasket(basket)).map(([id,quantity])=>({...purchasable.find(i=>i.id===id)!,quantity}));
 return {lines,count:lines.reduce((a,i)=>a+i.quantity,0),total:lines.reduce((a,i)=>a+(i.price||0)*i.quantity,0),review:lines.some(i=>i.review)};
}
export const money=(n:number)=>new Intl.NumberFormat('en-GB',{style:'currency',currency:'GBP',maximumFractionDigits:0}).format(n);
export function postcodeStatus(input:string){
 const normal=input.toUpperCase().replace(/\s+/g,'');
 if(!/^[A-Z]{1,2}\d[A-Z\d]?\d[A-Z]{2}$/.test(normal))return {valid:false,local:false,text:'Enter a full UK postcode, for example SG1 1AA.'};
 const outward=normal.slice(0,-3);
 const local=/^(SG([1-9]|1[0-4])|AL([1-9]|10)|WD([3-7]|1[789]|2[345])|EN[6789]|HP[1234])$/.test(outward);
 return {valid:true,local,text:local?'You’re in our Hertfordshire coverage area. Your exact address and collection will need confirmation.':'You may be outside our usual area. Save your estimate and we’ll need to check your address before arranging collection.'};
}
