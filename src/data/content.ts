import type { FaqItem, ProcessStep, Stat } from '../types';

/** All copy below is EDITABLE PLACEHOLDER content. */

export const manufacturingSteps: ProcessStep[] = [
{
  number: '01',
  title: 'Raw Material Selection',
  description:
  'Yarn and raw material are selected against the agreed construction, with lot details recorded before production is released.',
  image: '/images/manufacturing/step-01.jpg'

},
{
  number: '02',
  title: 'Yarn & Fabric Preparation',
  description:
  'Warping and preparation are set to the approved reed–pick, keeping the construction stable through the run.',
  image: '/images/manufacturing/step-02.jpg'

},
{
  number: '03',
  title: 'Weaving / Production',
  description:
  'Fabric is produced on monitored looms, with running checks against the approved sample and specification sheet.',
  image: '/images/manufacturing/step-03.jpg'

},
{
  number: '04',
  title: 'Quality Inspection',
  description:
  'Fabric is inspected on a lit frame for construction, width, weight and visual defects before it moves forward.',
  image: '/images/manufacturing/step-04.jpg'

},
{
  number: '05',
  title: 'Finishing',
  description:
  'Finishing is applied to the agreed handle and specification, with checks against the approved reference.',
  image: '/images/manufacturing/step-05.jpg'

},
{
  number: '06',
  title: 'Packing & Dispatch',
  description:
  'Rolls are packed to the buyer’s packing instruction, marked, and coordinated for dispatch with documentation.',
  image: '/images/manufacturing/step-06.jpg'

}];


export const qualityPoints = [
{
  title: 'Quality Inspection',
  description: 'Fabric checked on a lit inspection frame before it is cleared for packing.'
},
{
  title: 'Consistent Specifications',
  description: 'Width, weight and construction verified against the approved specification sheet.'
},
{
  title: 'Fabric Testing',
  description: 'Testing carried out as agreed with the buyer for the relevant end application.'
},
{
  title: 'Production Monitoring',
  description: 'Running checks during weaving so deviations are caught inside the lot, not after.'
},
{
  title: 'Packing Quality',
  description: 'Rolls packed, marked and protected per the buyer’s packing instruction.'
},
{
  title: 'B2B Quality Standards',
  description: 'Repeat orders matched to previously approved references wherever applicable.'
}];


export const applications = [
{
  name: 'Apparel',
  description: 'Woven bases for volume apparel programmes.',
  image: "/toWEBP/product-04.webp"

},
{
  name: 'Shirting',
  description: 'Fine-count constructions for formal and casual shirting.',
  image: "/toWEBP/product-08.webp"

},
{
  name: 'Uniforms & Workwear',
  description: 'Durable blended twills for institutional programmes.',
  image: "/toWEBP/product-05.webp"

},
{
  name: 'Home Textiles',
  description: 'Cotton and canvas bases for soft furnishing.',
  image: "/toWEBP/product-02.webp"

},
{
  name: 'Upholstery',
  description: 'Structured constructions with body and cover.',
  image: "/toWEBP/product-14.webp"

},
{
  name: 'Industrial Textiles',
  description: 'Utility fabrics produced to confirmed specification.',
  image: "/toWEBP/product-10.webp"

}];


export const whyChooseUs = [
{ title: 'Consistent Quality', description: 'Production checked against the approved specification at each stage.' },
{ title: 'B2B Bulk Supply', description: 'Programmes planned around bulk requirements and repeat orders.' },
{ title: 'Custom Fabric Development', description: 'Constructions developed against your GSM, width and finish brief.' },
{ title: 'Flexible Requirements', description: 'Specifications adjusted where the construction allows it.' },
{ title: 'Professional Support', description: 'A direct point of contact from inquiry through to dispatch.' },
{ title: 'Reliable Production', description: 'Committed timelines communicated openly, with status updates.' },
{ title: 'Sample Assistance', description: 'Samples arranged so you can approve before committing to bulk.' },
{ title: 'Export Support', description: 'Documentation and logistics coordination for international inquiries.' }];


export const customFabricSpecs = [
'GSM',
'Width',
'Composition',
'Weave',
'Finish',
'Colour',
'Application',
'Quantity'];


export const exportServices = [
{ title: 'Domestic Supply', description: 'Supply coordinated for buyers across domestic markets.' },
{ title: 'International Inquiry Support', description: 'Overseas inquiries handled with specification-led responses.' },
{ title: 'Sample Dispatch', description: 'Samples prepared and dispatched against confirmed requirements.' },
{ title: 'Bulk Production', description: 'Bulk planned once the sample and specification are approved.' },
{ title: 'Packaging', description: 'Packing carried out to the buyer’s stated instructions.' },
{ title: 'Logistics Coordination', description: 'Dispatch and documentation coordinated with your forwarder.' }];


export const stats: Stat[] = [
{ label: 'Years of Experience', value: 18, suffix: '+', note: 'Established mill operations' },
{ label: 'Fabric Variants', value: 120, suffix: '+', note: 'Standard & custom weaves' },
{ label: 'Production Capacity', value: 250, suffix: 'K+', note: 'Meters per month' },
{ label: 'Countries Served', value: 14, suffix: '+', note: 'Domestic & export markets' },
{ label: 'B2B Clients', value: 300, suffix: '+', note: 'Repeat trade buyers' }];


export const faqs: FaqItem[] = [
{
  question: 'What types of fabrics do you manufacture?',
  answer:
  'Our range covers cotton, greige polyester, blended, printed and specialty constructions, along with custom fabric development against buyer specifications. Share your end application and we will point you to the relevant range.'
},
{
  question: 'Can I request fabric samples?',
  answer:
  'Yes. Samples can be arranged against a confirmed requirement so you can assess the construction, hand-feel and finish before committing to bulk. Send a WhatsApp inquiry with the fabric and specification you have in mind.'
},
{
  question: 'Do you support custom fabric requirements?',
  answer:
  'Yes. Share your target GSM, width, composition, weave, finish, colour and end application, and our development team will work with you on the right construction and sampling plan.'
},
{
  question: 'What specifications can be customised?',
  answer:
  'Depending on the construction, GSM, width, composition, weave, finish and shade can typically be adjusted. Feasibility is confirmed at the development stage.'
},
{
  question: 'What is the minimum order quantity?',
  answer:
  'MOQ depends on the construction, shade and finish. Please share your requirement on WhatsApp and our sales team will confirm the applicable MOQ.'
},
{
  question: 'Do you supply bulk quantities?',
  answer:
  'Yes. Our production is planned around B2B bulk programmes and repeat orders. Bulk timelines are confirmed once the sample and specification are approved.'
},
{
  question: 'Do you support international inquiries?',
  answer:
  'Yes. We respond to international inquiries with specification-led proposals and coordinate documentation and dispatch with your nominated forwarder.'
},
{
  question: 'How can I request a quotation?',
  answer:
  'Use any “Request Quotation” button on the site, or send a WhatsApp inquiry with the fabric, specification and quantity. The more detail you share, the faster we can quote.'
},
{
  question: 'How can I contact your sales team?',
  answer:
  'WhatsApp is the fastest route and is monitored during business hours. You can also reach us by phone or email — all details are listed on the Contact page.'
}];


export const aboutStory = {
  eyebrow: 'About Us',
  heading: 'A manufacturing partner, not a middleman.',
  paragraphs: [
  'We are a B2B textile manufacturer and fabric supplier working with buyers who need a construction produced correctly, consistently, and on a schedule they can plan around.',
  'Our work starts with the specification. GSM, width, composition, weave and finish are agreed before production is released, and checked again before the fabric is packed. That discipline is what makes repeat orders predictable.',
  'Alongside our regular range, we develop custom constructions with buyers who arrive with a brief rather than a fabric — from first sample through to bulk.'],

  capabilities: [
  'Textile manufacturing expertise',
  'Production capabilities',
  'Quality-focused process',
  'B2B bulk supply',
  'Custom development',
  'Domestic & international inquiries']

};

export const trustBadges = [
'B2B Manufacturing',
'Bulk Supply',
'Custom Development',
'Quality Focused',
'Export Support'];