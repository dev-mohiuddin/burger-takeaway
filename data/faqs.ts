export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const TAKEAWAY_FAQS: FaqItem[] = [
  {
    id: "halal",
    question: "Is all meat 100% Halal certified?",
    answer:
      "Yes, absolutely. All of our British prime beef chuck, brisket, and buttermilk chicken are strictly certified 100% Halal by recognized UK certification bodies. No pork or alcohol is used in any of our kitchen preparations.",
  },
  {
    id: "delivery-zones",
    question: "What are your delivery times and zones?",
    answer:
      "We deliver within a 3.5-mile radius of our store. Our typical delivery time is 25 to 40 minutes during peak times. You can type your UK postcode into our checker above to confirm instant eligibility.",
  },
  {
    id: "collection",
    question: "How does 'Click & Collect' work?",
    answer:
      "Select 'Collection' at the top of the page. Your order will be fired on the griddle fresh and will typically be packaged hot and ready for pickup within 12-18 minutes. Simply show your confirmation code at our collection counter.",
  },
  {
    id: "allergens",
    question: "Do you cater for allergies and dietary requirements?",
    answer:
      "We offer gluten-free artisan buns and vegan rosemary fries. A detailed allergen matrix (covering gluten, dairy, celery, mustard, nuts) is available on every dish. Please leave special kitchen notes during checkout if you have severe allergies.",
  },
  {
    id: "packaging",
    question: "How do you ensure burgers arrive crispy and hot?",
    answer:
      "We use custom ventilated, 100% recyclable thermal burger boxes. These allow steam to escape so buns and fries never get soggy during transit while retaining maximum sizzle and warmth.",
  },
];
