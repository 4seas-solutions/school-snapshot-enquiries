import logoAsset from "@/assets/school-logo.asset.json";
import heroAsset from "@/assets/home-hero.asset.json";
import introductionAsset from "@/assets/introduction.asset.json";
import roboticsAsset from "@/assets/robotics-stem.asset.json";
import computerLabAsset from "@/assets/computer-lab.asset.json";
import readingAsset from "@/assets/reading.asset.json";
import digitalClassroomAsset from "@/assets/digital-classrooms.asset.json";
import beyondSportsAsset from "@/assets/beyond-sports.asset.json";
import beyondArtsAsset from "@/assets/beyond-arts.asset.json";
import purRoadAsset from "@/assets/pur-road-campus.asset.json";
import ramaViharAsset from "@/assets/rama-vihar-campus.asset.json";
import closingAsset from "@/assets/closing-invitation.asset.json";

export type CampusId = "pur-road" | "rama-vihar";

export const campusDetails = [
  {
    id: "pur-road",
    name: "Britti School of Excellence, Pur Road",
    shortName: "Pur Road",
    gradeRange: "Playgroup to Grade 8",
    gradeLimit: 8,
    address: "RIICO Industrial Area, opposite Sumatax, Pur Road, Bhilwara 311001",
    phone: "+91 91193 00212",
    phoneLink: "tel:+919119300212",
    email: "support.bsoe@brittischool.com",
    emailLink: "mailto:support.bsoe@brittischool.com",
    mapLink: "https://maps.app.goo.gl/8WFTcgEDD79fHrWA8",
    whatsappNumber: "919119300212",
    photo: {
      src: purRoadAsset.url,
      alt: "Three pupils smile together at the Pur Road campus",
      width: 1536,
      height: 1024,
    },
  },
  {
    id: "rama-vihar",
    name: "Britti Bloom, Rama Vihar",
    shortName: "Rama Vihar",
    gradeRange: "Playgroup to Grade 3",
    gradeLimit: 3,
    address: "Plot 1/414, 422, Rama Vihar, near D Mart, Sukhadiya Circle, Bhilwara 311001",
    phone: "+91 91193 00289",
    phoneLink: "tel:+919119300289",
    email: "support.rv@brittischool.com",
    emailLink: "mailto:support.rv@brittischool.com",
    mapLink: "https://maps.app.goo.gl/q95Y5zcMjZjg8YS87",
    whatsappNumber: "919119300289",
    photo: {
      src: ramaViharAsset.url,
      alt: "Children play together at the Rama Vihar campus",
      width: 1536,
      height: 1024,
    },
  },
] as const;

export const gradeSequence = [
  { id: "playgroup", label: "Playgroup", stage: "early", gradeNumber: null },
  { id: "nursery", label: "Nursery", stage: "early", gradeNumber: null },
  { id: "junior-kg", label: "Junior KG", stage: "early", gradeNumber: null },
  { id: "senior-kg", label: "Senior KG", stage: "early", gradeNumber: null },
  { id: "grade-1", label: "Grade 1", stage: "school", gradeNumber: 1 },
  { id: "grade-2", label: "Grade 2", stage: "school", gradeNumber: 2 },
  { id: "grade-3", label: "Grade 3", stage: "school", gradeNumber: 3 },
  { id: "grade-4", label: "Grade 4", stage: "school", gradeNumber: 4 },
  { id: "grade-5", label: "Grade 5", stage: "school", gradeNumber: 5 },
  { id: "grade-6", label: "Grade 6", stage: "school", gradeNumber: 6 },
  { id: "grade-7", label: "Grade 7", stage: "school", gradeNumber: 7 },
  { id: "grade-8", label: "Grade 8", stage: "school", gradeNumber: 8 },
] as const;

export const classCapacityRules = [
  {
    campusIds: ["pur-road", "rama-vihar"],
    stage: "early",
    minimumGrade: null,
    maximumGrade: null,
    studentsPerClass: 30,
    teachersPerClass: 2,
  },
  {
    campusIds: ["rama-vihar"],
    stage: "school",
    minimumGrade: 1,
    maximumGrade: 3,
    studentsPerClass: 30,
    teachersPerClass: 2,
  },
  {
    campusIds: ["pur-road"],
    stage: "school",
    minimumGrade: 1,
    maximumGrade: 8,
    studentsPerClass: 32,
    teachersPerClass: null,
  },
] as const;

export const siteContent = {
  brand: {
    name: "Britti School of Excellence",
    logo: {
      src: logoAsset.url,
      alt: "Britti School of Excellence",
      width: 1558,
      height: 771,
    },
  },
  fonts: {
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Libre+Caslon+Display&display=swap",
      },
    ],
  },
  metadata: {
    root: {
      title: "Britti School of Excellence | Bhilwara",
      description: "A school in Bhilwara for children from Playgroup to Grade 8, on two campuses.",
    },
    home: {
      title: "Britti School of Excellence | Bhilwara",
      description: "A school in Bhilwara for children from Playgroup to Grade 8, on two campuses.",
    },
    admissions: {
      title: "Admissions | Britti School of Excellence, Bhilwara",
      description: "Enquire about admissions and plan a visit to a Britti campus in Bhilwara.",
    },
  },
  header: {
    links: [
      { label: "Our school", href: "/#our-school" },
      { label: "Learning", href: "/#learning" },
      { label: "Campuses", href: "/#campuses" },
    ],
    admissionsLabel: "Admissions",
    enquireLabel: "Enquire",
    mobileNavigationLabel: "Main navigation",
    openMenuLabel: "Open menu",
    closeMenuLabel: "Close menu",
  },
  home: {
    hero: {
      title: "Where values meet excellence",
      introduction:
        "A school in Bhilwara for children from Playgroup to Grade 8, on two campuses.",
      enquiryButton: "Enquire about admission",
      visitButton: "Plan a campus visit",
      photo: {
        src: heroAsset.url,
        alt: "Children stretching together outside at school",
        width: 2048,
        height: 1365,
      },
    },
    introduction: {
      title: "Education today asks for more than academics",
      body: "Britti brings together a structured curriculum, experienced teachers and a clear value system, so children grow in knowledge and in character.",
      photo: {
        src: introductionAsset.url,
        alt: "A teacher works with pupils in their classroom",
        width: 1536,
        height: 1024,
      },
    },
    classFinder: {
      title: "Find your child's class",
      selectionLabel: "Choose a class",
      selectGradeLabel: "Select {grade}",
      campusLabel: "Campus",
      classSizeLabel: "Class size",
      sizeFormat: "{students} students per class",
      sizeWithTeachersFormat: "{students} students per class, with {teachers} teachers",
      enquiryButton: "Enquire at {campus}",
      classGroupLabel: "Classes from Playgroup to Grade 8",
    },
    learning: {
      title: "Learning spaces",
      items: [
        {
          title: "Robotics and STEM lab",
          photo: {
            src: roboticsAsset.url,
            alt: "Pupils explore a robotics activity with a teacher",
            width: 1536,
            height: 1024,
          },
        },
        {
          title: "Computer lab",
          photo: {
            src: computerLabAsset.url,
            alt: "Pupils work at computers in the computer lab",
            width: 2426,
            height: 2560,
          },
        },
        {
          title: "Reading",
          photo: {
            src: readingAsset.url,
            alt: "Pupils read together in the school library",
            width: 2560,
            height: 2560,
          },
        },
        {
          title: "Digital panel classrooms",
          photo: {
            src: digitalClassroomAsset.url,
            alt: "Pupils sit in a classroom with a digital display",
            width: 2560,
            height: 2182,
          },
        },
      ],
    },
    beyondClassroom: {
      title: "Sport, music, dance and art are part of the week",
      activities: [
        "Football",
        "Cricket",
        "Basketball",
        "Badminton",
        "Pickleball",
        "Athletics",
        "Skating",
        "Chess",
        "Carrom",
        "Table tennis",
        "Indian and Western music",
        "Dance",
        "Art and craft",
      ],
      photos: [
        {
          src: beyondSportsAsset.url,
          alt: "A pupil plays a blue drum in a music activity",
          width: 1541,
          height: 1541,
        },
        {
          src: beyondArtsAsset.url,
          alt: "Pupils take part in a group activity",
          width: 1536,
          height: 1024,
        },
      ],
    },
    campuses: {
      title: "Two campuses",
      entries: campusDetails,
    },
    care: {
      title: "Safety and care",
      items: [
        "CCTV-enabled campuses",
        "Air-conditioned classrooms",
        "Air-conditioned buses for pick and drop",
      ],
    },
    closing: {
      title: "Come and see the school",
      enquiryButton: "Enquire",
      photo: {
        src: closingAsset.url,
        alt: "A pupil works on a robotics activity",
        width: 2422,
        height: 2560,
      },
    },
  },
  admissions: {
    title: "Admissions",
    introduction: "Send an enquiry, hear from the school, then visit the campus.",
    steps: ["Send an enquiry", "The school contacts you", "Visit the campus"],
    form: {
      title: "Send an enquiry",
      studentName: "Student name",
      parentName: "Parent name",
      mobileNumber: "Mobile number",
      mobileHelp: "Use a 10-digit Indian mobile number.",
      email: "Email",
      optionalLabel: "Optional",
      requiredLabel: "Required",
      campus: "Campus",
      campusPlaceholder: "Choose a campus",
      class: "Class",
      classPlaceholder: "Choose a class",
      classDisabledPlaceholder: "Choose a campus first",
      consent:
        "I agree to be contacted by the school about this enquiry by phone or WhatsApp.",
      submit: "Submit enquiry",
      invalidMobile: "Enter a valid 10-digit Indian mobile number.",
      previewNotice: "Preview only. This enquiry has not been sent.",
    },
  },
  whatsapp: {
    buttonLabel: "WhatsApp us",
    panelLabel: "Choose a campus for WhatsApp",
    chooseCampus: "Choose a campus",
    numberStatus: "To be confirmed",
    prefilledMessage: "Hello, I would like to enquire about admissions at {campus}.",
  },
  footer: {
    campusesLabel: "Campuses",
    socialLabel: "Follow Britti",
    legal: "© M/S Jai Memorial Educational Society / Britti School",
    socialLinks: [
      { label: "Facebook", href: "https://www.facebook.com/share/1GSitbx1fc/" },
      { label: "Instagram", href: "https://www.instagram.com/brittibhilwara" },
      { label: "YouTube", href: "https://youtube.com/@brittigroupschool" },
    ],
  },
} as const;