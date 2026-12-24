import type { CityFigure } from "@/components/figures/cities";
import type { WorkedQuestion } from "@/lib/worked-questions";

// Everything on /tutoring/<city>. Lessons are online, so these pages must say so
// plainly and never suggest an office, a centre or a tutor who drives over.
//
// Keep them about tutoring in that city. Nothing about university admissions or other
// schools' programs.
//
// School names were checked in December 2026 against the York Region boards' own
// pages and Ontario's school listing. Check again before adding one: schools get
// renamed.

export type SchoolList = { board: string; names: string[] };
export type Area = { name: string; text: string; schools: string };

export type CityContent = {
  slug: string;
  city: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  /** Each city has its own, in a course that has no page of its own there. */
  question: WorkedQuestion;
  figure: CityFigure;
  /** The page for the course the question is from. */
  related: { label: string; href: string };
  schools?: SchoolList[];
  /** Toronto is grouped by part of the city, since it has over a hundred high schools. */
  areas?: Area[];
};

export const locations: CityContent[] = [
  {
    slug: "toronto",
    city: "Toronto",
    metaTitle: "Tutoring in Toronto, Grade 9 to University",
    metaDescription:
      "Private online tutors for Toronto students in math, science, French and computer science, Grade 9 to university. One-on-one or small group. (437) 777-4828.",
    intro:
      "Online tutors for students across Toronto, from Etobicoke to Scarborough. Grade 9 to first-year university, in private lessons or a small group.",
    question: {
      course: "MDM4U",
      topic: "the normal distribution",
      question:
        "A phone battery lasts 12.0 hours on average, with a standard deviation of 0.8 hours. Battery life is normally distributed. What percent of batteries last more than 13.2 hours?",
      steps: [
        {
          math: "*z* = @f{*x* − *μ*}{*σ*} = @f{13.2 − 12.0}{0.8} = 1.5",
          text: "13.2 hours is 1.5 standard deviations above the mean."
        },
        { math: "*P*(*Z* < 1.5) = 0.9332", text: "The z-table gives the area to the left." },
        { math: "1 − 0.9332 = 0.0668", text: "“More than” is the area to the right." }
      ],
      answer: "About 6.7%",
      watch: "Stopping at 93%. Those are the batteries that run out before 13.2 hours."
    },
    figure: "BellCurve",
    related: { label: "MDM4U Data Management", href: "/subjects/data-management-tutoring" },
    areas: [
      {
        name: "North York",
        text: "Willowdale, Don Mills, Bayview Village and Bathurst Manor.",
        schools: "Earl Haig, A.\u00a0Y.\u00a0Jackson, York Mills, Don Mills, William Lyon Mackenzie, Newtonbrook, Victoria Park"
      },
      {
        name: "Scarborough",
        text: "Agincourt, Malvern, Woburn, West Hill and the Bluffs.",
        schools: "Agincourt, Albert Campbell, R.\u00a0H.\u00a0King, Woburn, West Hill, Cedarbrae, Birchmount Park"
      },
      {
        name: "Etobicoke",
        text: "The Kingsway, Islington, Mimico, Markland Wood and Rexdale.",
        schools: "Etobicoke Collegiate, Richview, Martingrove, Silverthorn, Lakeshore, Etobicoke School of the Arts"
      },
      {
        name: "Downtown, Midtown and East York",
        text: "The Annex, High Park, Riverdale, Leaside, the Beaches and Yonge and Eglinton.",
        schools: "North Toronto, Northern, Lawrence Park, Leaside, Riverdale, Jarvis, Harbord, Humberside, Malvern Collegiate"
      }
    ]
  },
  {
    slug: "mississauga",
    city: "Mississauga",
    metaTitle: "Tutoring in Mississauga, Grade 9 to University",
    metaDescription:
      "Tutoring for Mississauga students in math, physics, chemistry, biology and French. Private online lessons, one-on-one or in a small group. (437) 777-4828.",
    intro:
      "Online tutors for students in Port Credit, Erin Mills, Streetsville, Meadowvale and the rest of Mississauga. Grade 9 to first-year university, in private lessons or a small group.",
    question: {
      course: "Core French",
      topic: "passé composé or imparfait",
      question: "Put both verbs in the past: «\u00a0Il\u00a0___\u00a0(pleuvoir) quand nous\u00a0___\u00a0(sortir).\u00a0»",
      steps: [
        { text: "The rain was already going on, so it is the background. Use the imparfait: pleuvait." },
        { text: "Going out happened once, at one moment. Use the passé composé." },
        { text: "Sortir takes être here: nous sommes." },
        { text: "With être, the participle agrees with nous: sortis, or sorties for a group of girls." }
      ],
      answer: "Il pleuvait quand nous sommes sortis.",
      watch: "Writing « nous avons sorti ». With avoir, sortir needs an object: nous avons sorti le chien."
    },
    figure: "PastTenses",
    related: { label: "Core French, Grade 9 to 12", href: "/subjects/french-tutoring" },
    schools: [
      {
        board: "Peel District School Board",
        names: [
          "Applewood Heights", "Cawthra Park", "Clarkson", "Erindale", "Glenforest", "John Fraser", "Lorne Park",
          "Meadowvale", "Mississauga Secondary", "Port Credit", "Rick Hansen", "Stephen Lewis", "Streetsville",
          "The Woodlands"
        ]
      },
      {
        board: "Dufferin-Peel Catholic District School Board",
        names: [
          "Ascension of Our Lord", "Father Michael Goetz", "Iona", "John Cabot", "Our Lady of Mount Carmel",
          "Philip Pocock", "St. Aloysius Gonzaga", "St. Francis Xavier", "St. Joan of Arc", "St. Marcellinus", "St. Martin"
        ]
      }
    ]
  },
  {
    slug: "vaughan",
    city: "Vaughan",
    metaTitle: "Tutoring in Vaughan, Grade 9 to University",
    metaDescription:
      "Vaughan tutors for math, science and French, Grade 9 to university. Online, one-on-one or in a small group. Woodbridge, Maple, Thornhill. (437) 777-4828.",
    intro:
      "Online tutors for students in Woodbridge, Maple, Thornhill, Concord, Kleinburg and the rest of York Region. Grade 9 to first-year university, in private lessons or a small group.",
    question: {
      course: "SNC2D",
      topic: "a converging lens",
      question:
        "An object stands 30 cm from a converging lens with a focal length of 10 cm. Where does the image form, and how big is it?",
      steps: [
        { math: "@f{1}{*f*} = @f{1}{*d*_{o}} + @f{1}{*d*_{i}}", text: "Use the thin lens equation." },
        { math: "@f{1}{*d*_{i}} = @f{1}{10} − @f{1}{30} = @f{2}{30}", text: "Rearrange it, then put the numbers in." },
        {
          math: "*d*_{i} = 15 cm",
          text: "Flip the fraction. The answer is positive, so the image is on the far side of the lens."
        },
        {
          math: "*M* = −@f{*d*_{i}}{*d*_{o}} = −@f{15}{30} = −0.5",
          text: "The image is half as tall. The minus sign means it is upside down."
        }
      ],
      answer: "15 cm past the lens, upside down and half as tall",
      watch: "Stopping at 2/30. That is 1 over the distance, not the distance."
    },
    figure: "Lens",
    related: { label: "Grade 9 and 10 science", href: "/subjects/science-tutoring" },
    schools: [
      {
        board: "York Region District School Board",
        names: [
          "Emily Carr", "Hodan Nalayeh", "Maple High School", "Stephen Lewis", "Tommy Douglas", "Westmount Collegiate",
          "Woodbridge College"
        ]
      },
      {
        board: "York Catholic District School Board",
        names: ["Father Bressani", "Holy Cross", "St. Elizabeth", "St. Jean de Brebeuf", "St. Joan of Arc"]
      }
    ]
  },
  {
    slug: "markham",
    city: "Markham",
    metaTitle: "Tutoring in Markham, Grade 9 to University",
    metaDescription:
      "Tutors for Markham students in math, chemistry, physics, biology and French, Grade 9 to university. Online, private or small group. Call (437) 777-4828.",
    intro:
      "Online tutors for students in Unionville, Cornell, Milliken, Berczy Village and Greensborough. Grade 9 to first-year university, in private lessons or a small group.",
    question: {
      course: "MCR3U",
      topic: "a sinusoidal function",
      question:
        "A Ferris wheel has a radius of 20 m, and its centre is 22 m above the ground. It turns once every 60 seconds, and riders get on at the bottom. How high is a rider after 20 seconds?",
      steps: [
        { math: "*h* = −20 cos(*kt*) + 22", text: "Riders start at the lowest point, so use a negative cosine." },
        { math: "*k* = @f{360°}{60} = 6° per second", text: "One turn is 360°." },
        { math: "*h* = −20 cos(120°) + 22", text: "In 20 seconds the wheel turns 6 × 20 = 120°." },
        { math: "*h* = 10 + 22 = 32 m", text: "The cosine of 120° is −0.5." }
      ],
      answer: "32 m above the ground",
      watch: "Losing the minus sign, which gives 12 m."
    },
    figure: "FerrisWheel",
    related: { label: "Math, Grade 9 to 12", href: "/subjects/math-tutoring" },
    schools: [
      {
        board: "York Region District School Board",
        names: [
          "Bill Crothers", "Bill Hogarth", "Bur Oak", "Markham District", "Markville", "Middlefield Collegiate",
          "Milliken Mills", "Pierre Elliott Trudeau", "Thornlea", "Unionville"
        ]
      },
      {
        board: "York Catholic District School Board",
        names: ["Father Michael McGivney", "St. Augustine", "St. Brother André", "St. Robert"]
      }
    ]
  },
  {
    slug: "brampton",
    city: "Brampton",
    metaTitle: "Tutoring in Brampton, Grade 9 to University",
    metaDescription:
      "Tutoring for Brampton high school and first-year university students: math, science, French and computer science. Online, 60 minutes a week. (437) 777-4828.",
    intro:
      "Online tutors for students in Bramalea, Springdale, Mount Pleasant and the rest of Brampton. Grade 9 to first-year university, in private lessons or a small group.",
    question: {
      course: "MTH1W",
      topic: "where two lines meet",
      question:
        "A 20 cm candle burns down 2 cm every hour. A 14 cm candle burns down 1 cm every hour. If they are lit together, when are they the same height, and how tall are they then?",
      steps: [
        { math: "*h* = 20 − 2*t*", text: "The first candle starts at 20 and loses 2 every hour." },
        { math: "*h* = 14 − *t*", text: "The second starts at 14 and loses 1." },
        { math: "20 − 2*t* = 14 − *t*", text: "The heights are the same, so set them equal." },
        { math: "*t* = 6", text: "Add `2*t*` to both sides, then subtract 14." },
        { math: "*h* = 14 − 6 = 8", text: "Check with the other candle: 20 − 12 is 8 too." }
      ],
      answer: "After 6 hours, when both are 8 cm tall",
      watch: "Stopping at 6. The question also asks for the height."
    },
    figure: "Candles",
    related: { label: "Math, Grade 9 to 12", href: "/subjects/math-tutoring" },
    schools: [
      {
        board: "Peel District School Board",
        names: [
          "Bramalea", "Brampton Centennial", "Castlebrooke", "Central Peel", "Chinguacousy", "David Suzuki",
          "Fletcher's Meadow", "Harold M.\u00a0Brathwaite", "Heart Lake", "Jean Augustine", "Louise Arbour", "North Park",
          "Sandalwood Heights", "Turner Fenton"
        ]
      },
      {
        board: "Dufferin-Peel Catholic District School Board",
        names: [
          "Cardinal Ambrozic", "Cardinal Leger", "Holy Name of Mary", "St. Augustine", "St. Edmund Campion",
          "St. Marguerite d'Youville", "St. Roch"
        ]
      }
    ]
  }
];

export function getLocation(slug: string): CityContent | undefined {
  return locations.find((l) => l.slug === slug);
}

export const locationSlugs = locations.map((l) => l.slug);
