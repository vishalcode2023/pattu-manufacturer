import SeoLandingPage from "./SeoLandingPage";
import { CONTACT, RETAIL_COUNTER } from "../config/site";

const wholesaleRelated = [
  { to: "/b2b", label: "Wholesale pattu pavada" },
  { to: "/manufacturing", label: "Our manufacturing process" },
  { to: "/collection", label: "Full pattu langa collection" },
  { to: "/contact", label: "Contact our team" },
];

export function PattuPavadaCategoryPage() {
  return (
    <SeoLandingPage
      eyebrow="Girls' Traditional Collection"
      title="Pattu Pavada Collection"
      intro="Explore pattu pavada and pattu pavadai styles for girls, with options for family retail orders and boutique buying. Regional naming varies, so confirm the exact skirt, blouse and drape pieces included before ordering."
      image="/ET_03_A.avif"
      imageAlt="Traditional pattu pavada collection with festive skirt and blouse styling"
      sections={[
        {
          heading: "Pattu pavada styles for family occasions",
          paragraphs: [
            "Pattu pavada is a traditional South Indian skirt-and-blouse outfit commonly known as pattu pavadai in Tamil Nadu and pattu langa in nearby regions. Designs can include a zari border, coordinated blouse, lining and, in some sets, a langa davani or half-saree-style drape.",
            "For a family purchase, choose by the child's comfort, age, measurements and occasion. Ask for current photographs, fabric details and exact pieces included. A product name alone does not confirm whether a blouse, lining or davani is part of the set.",
          ],
        },
        {
          heading: "What to confirm before an order",
          paragraphs: ["A clear quote should cover the complete garment configuration rather than only the displayed design."],
          bullets: [
            "Waist and skirt measurements",
            "Blouse measurements and included pieces",
            "Fabric and lining description",
            "Border and embellishment details",
            "Available colour and size",
            "Dispatch, delivery and defect terms",
          ],
        },
        {
          heading: "Pattu pavada for retail and wholesale",
          paragraphs: [
            "Families can request current retail availability, while boutiques, resellers and ethnic-wear stores can discuss size runs, repeat orders and bulk supply. Minimum quantity and mixed-size rules should be confirmed in writing.",
            "Use the size guide before finalising a child's fit and the shipping and returns policy before completing payment.",
          ],
        },
      ]}
      related={[
        { to: "/b2c", label: "Shop pattu pavada for girls" },
        { to: "/size-guide", label: "Pattu pavada size guide" },
        { to: "/shipping-returns", label: "Shipping and returns" },
        ...wholesaleRelated,
      ]}
    />
  );
}

export function PattuLangaCategoryPage() {
  return (
    <SeoLandingPage
      eyebrow="South Indian Langa Collection"
      title="Pattu Langa & Langa Blouse Collection"
      intro="Discover pattu langa, langa blouse and coordinated South Indian traditional wear for girls, with retail and wholesale enquiry support across India."
      image="/ET_01_A.avif"
      imageAlt="Pattu langa with coordinating blouse and traditional border"
      sections={[
        {
          heading: "Regional names and outfit pieces",
          paragraphs: [
            "Pattu langa is widely used in Andhra Pradesh and Telangana for the traditional girls' skirt and blouse set. In Karnataka, related terminology includes uddalanga and langa blouse. Tamil Nadu commonly uses pattu pavada or pattu pavadai.",
            "Before ordering, confirm whether the listing contains a skirt, blouse, lining and optional langa davani or voni. The right regional name should describe the exact outfit, not a seller's assumption.",
          ],
        },
        {
          heading: "Wholesale and private-label enquiries",
          paragraphs: [
            "Trade buyers can enquire about assortment planning, size mix, current availability, MOQ and private-label feasibility. Material, finished specifications and packaging details should be confirmed for each order.",
            "For export or larger trade requirements, share the destination, quantity, style mix and required date so the manufacturer can provide a specific written quote.",
          ],
        },
      ]}
      related={[
        { to: "/b2b", label: "Pattu langa wholesale" },
        { to: "/manufacturing", label: "Manufacturing process" },
        { to: "/blog/private-label-pattu-pavada", label: "Private-label buying guide" },
        { to: "/contact", label: "Request a quote" },
      ]}
    />
  );
}

export function LangaBlouseCategoryPage() {
  return (
    <SeoLandingPage
      eyebrow="Matching Traditional Blouses"
      title="Langa Blouse Collection"
      intro="Pattu pavada and pattu langa outfits can include coordinating or contrast langa blouses. This collection page explains the information needed for an accurate blouse and skirt enquiry."
      image="/ET_04_A.avif"
      imageAlt="Traditional langa blouse set for a girls' ethnic outfit"
      sections={[
        {
          heading: "Confirm blouse and garment specifications",
          paragraphs: [
            "A langa blouse can vary in sleeve, shoulder, chest, arm opening and closure. Ask for the required measurement method and confirm whether the blouse is included in the advertised set.",
            "For a wholesale size run, agree the size chart, blouse fit and production reference. Minor variations should be documented before the order is confirmed.",
          ],
        },
        {
          heading: "Coordinate with pattu pavada or pattu langa",
          paragraphs: [
            "Use the skirt, border and blouse shade together when comparing designs. If the display image is representative rather than exact, request current photographs before payment.",
          ],
        },
      ]}
      related={[
        { to: "/size-guide", label: "Size and measurement guide" },
        { to: "/collections/pattu-pavada", label: "Pattu pavada collection" },
        { to: "/b2b", label: "Wholesale langa blouse" },
        { to: "/contact", label: "Enquire about a set" },
      ]}
    />
  );
}

export function SizeGuidePage() {
  return (
    <SeoLandingPage
      eyebrow="Fit & Measurement Guide"
      title="Pattu Pavada Size Guide for Girls"
      intro="Use this guide to record the measurements needed for a pattu pavada or pattu langa. Measurements and garment charts can vary by maker, so always confirm the seller's method and size chart."
      image="/img13.avif"
      imageAlt="Pattu pavada size guide product and border detail"
      sections={[
        {
          heading: "Before measuring",
          paragraphs: [
            "Ask the seller whether the chart is based on a child's body measurements or finished garment measurements. A size number can differ between makers.",
            "Use a flexible measuring tape, light clothing and a comfortable, level posture. Record the unit and date so the same figures are not confused when ordering for a sibling or as a boutique size run.",
          ],
        },
        {
          heading: "Measurements commonly needed",
          paragraphs: ["The exact requirements vary by garment and should be confirmed against the product size chart."],
          bullets: [
            "Waist circumference",
            "Skirt length from waistband",
            "Blouse chest or flat chest measurement",
            "Shoulder width",
            "Blouse length",
            "Sleeve length and arm opening",
          ],
        },
        {
          heading: "Choosing the right fit",
          paragraphs: [
            "For a child, the outfit should allow sitting, walking and arm movement without excess length or a tight waistband. If measurements fall between sizes, send the exact figures to the seller before payment.",
            "For a boutique size run, agree the chart and quantity for each size. Do not assume that age labels are consistent across every design.",
          ],
        },
      ]}
      related={[
        { to: "/collections/pattu-pavada", label: "Pattu pavada collection" },
        { to: "/blog/pattu-pavada-size-chart-girls", label: "Detailed size chart guide" },
        { to: "/b2c", label: "Retail pattu pavada" },
        { to: "/b2b", label: "Wholesale size runs" },
      ]}
    />
  );
}

export function AboutPage() {
  return (
    <SeoLandingPage
      eyebrow="Pattu Pavadas & Ethnic Collections"
      title="About Pattu Pavada Manufacturing"
      intro="Pattu Pavadas is a traditional South Indian girls' ethnic-wear manufacturing and supply business associated with Ethnic Collections in Mysuru, Karnataka."
      image="/img12.avif"
      imageAlt="Traditional zari embroidery and finishing on a pattu garment"
      sections={[
        {
          heading: "Our product focus",
          paragraphs: [
            "The business focuses on pattu pavada, pattu langa, langa blouse and related traditional South Indian garment ranges for families, boutiques, resellers and distributors.",
            "Regional terms vary. Pattu pavada and pattu pavadai are common in Tamil Nadu, pattu langa is common in Andhra Pradesh and Telangana, and terms such as uddalanga and langa blouse are used in Karnataka.",
          ],
        },
        {
          heading: "Manufacturing and supply",
          paragraphs: [
            "The manufacturing process includes fabric selection, cutting, stitching, hand finishing and packaging. Each order and stock item should be confirmed for the actual material, included pieces, size and dispatch terms.",
            "Ethnic Collections supports retail enquiries and Pattu Pavadas supports wholesale, bulk and export conversations. Family and trade customers can enquire directly by phone or WhatsApp.",
          ],
        },
        {
          heading: "Serve and visit",
          paragraphs: [
            "The retail counter is at 1 & 2, Sri Kuvempu Vidhyavardhaka Trust, Kalidasa Road, Jayalakshmipuram, Mysuru, Karnataka 570012, India.",
            "Contact details and current availability are published on the contact page. Genuine opening hours should be confirmed by phone before travel.",
          ],
        },
      ]}
      related={[
        { to: "/manufacturing", label: "Manufacturing process" },
        { to: "/b2b", label: "Wholesale and bulk supply" },
        { to: "/b2c", label: "Retail pattu pavada" },
        { to: "/contact", label: "Visit or contact us" },
      ]}
    />
  );
}

export function MysuruLocationPage() {
  return (
    <SeoLandingPage
      eyebrow="Mysuru, Karnataka"
      title="Pattu Pavada & Girls' Traditional Wear Shop in Mysuru"
      intro="Visit Ethnic Collections in Jayalakshmipuram for individual enquiries about pattu pavada, pattu langa and girls' traditional outfits. Families can check current styles, sizes and availability directly; boutiques and trade buyers can contact the manufacturer about wholesale."
      image="/whole1.avif"
      imageAlt="Pattu pavada and pattu langa styles available at Ethnic Collections in Mysuru"
      contactDetails={{
        name: RETAIL_COUNTER.name,
        addressLines: RETAIL_COUNTER.addressLines,
        phone: CONTACT.phone,
        phoneHref: `tel:+${CONTACT.whatsappNumber}`,
      }}
      sections={[
        {
          heading: "Pattu pavada and girls' traditional wear in Mysuru",
          paragraphs: [
            "The retail counter welcomes individual enquiries about pattu pavada, pattu langa and related South Indian girls' ethnic wear. Ask about current designs, sizes, colours and in-store availability before visiting.",
            "Wholesale buyers can ask separately about size runs and bulk requirements.",
          ],
        },
        {
          heading: "Visit the Ethnic Collections retail counter",
          paragraphs: [
            "The counter supports individual purchases, in-person assistance and phone or video-call product viewing. Delivery options and current stock should be confirmed with the team.",
          ],
        },
      ]}
      related={[
        { to: "/contact", label: "Contact and directions" },
        { to: "/b2c", label: "Pattu pavada for girls" },
        { to: "/b2b", label: "Wholesale in Karnataka" },
        { to: "/size-guide", label: "Size guide" },
      ]}
    />
  );
}
