import type { QA } from "@/components/sections/FaqList";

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
  schoolsIntro: string;
  schools?: SchoolList[];
  /** Toronto is grouped by part of the city, since it has over a hundred high schools. */
  areas?: Area[];
  notesHeading: string;
  notes: { title: string; body: string }[];
  faqs: QA[];
  nearby: string[];
};

export const locations: CityContent[] = [
  {
    slug: "toronto",
    city: "Toronto",
    metaTitle: "Tutoring in Toronto, Grade 9 to University",
    metaDescription:
      "Online tutoring for Toronto students in math, sciences, French and computer science, Grade 9 to first-year university. Call (437) 777-4828.",
    intro:
      "Online tutoring for students in every part of Toronto, from Etobicoke to Scarborough. We teach the Ontario high school courses and first-year university math and science, 60 minutes a week.",
    schoolsIntro:
      "Lessons follow the outline from your student's own school, public or Catholic. These are some of the schools in each part of the city.",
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
    ],
    notesHeading: "Studying in Toronto",
    notes: [
      {
        title: "Semesters and full-year schools",
        body: "Some Toronto high schools run on semesters and others teach all eight courses from September to June. A full-year course moves more slowly and has longer gaps between tests, so older units need more review. We plan around whichever one your student has."
      },
      {
        title: "More than one subject",
        body: "A student who needs help in two subjects gets a tutor for each. We try to put the lessons on different days, so there’s time to do the practice in between."
      }
    ],
    faqs: [
      {
        q: "Are lessons in person anywhere in Toronto?",
        a: "No, all of our lessons are online. The tutor and student talk over video and write on the same screen, and the time works the same whether you're in Rexdale or Riverdale."
      },
      {
        q: "Do you tutor students at independent schools in Toronto?",
        a: "Yes. If the school teaches Ontario credits, the course codes and units are the same ones we work with. Tell us if the school uses its own textbook."
      },
      {
        q: "My student commutes an hour each way. Is there still time for this?",
        a: "One 60-minute lesson a week is usually manageable. Since there's no second trip, it can start soon after they get home."
      }
    ],
    nearby: ["mississauga", "vaughan", "markham"]
  },
  {
    slug: "mississauga",
    city: "Mississauga",
    metaTitle: "Tutoring in Mississauga, Grade 9 to University",
    metaDescription:
      "Online tutoring for Mississauga students in math, physics, chemistry, biology and French, Grade 9 to first-year university. Call (437) 777-4828.",
    intro:
      "Online tutoring for Mississauga students in Grade 9 to 12 and first-year university. One lesson a week, one-on-one or in a group of three or four.",
    schoolsIntro:
      "We work from the course outline your student was given at school, in either board. High schools in Mississauga include:",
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
    ],
    notesHeading: "How it works in Mississauga",
    notes: [
      {
        title: "One tutor, one time",
        body: "We match your student with a tutor who teaches their course, and the two of them meet at the same time every week. If an evening gets busy with practices or a shift at work, tell us and we'll look for another slot."
      },
      {
        title: "Across the city",
        body: "Port Credit, Lorne Park, Erin Mills, Streetsville, Meadowvale, Churchill Meadows, Cooksville and Malton are a long way apart by car. Online, they're all the same distance from a tutor."
      }
    ],
    faqs: [
      {
        q: "Do you have a learning centre in Mississauga we can visit?",
        a: "No. Lessons are online, so there isn't a centre. If you'd like to talk to someone first, call us."
      },
      {
        q: "Do you help with homework, or only with tests?",
        a: "Both. Most lessons start with that week's homework, since it shows where your student is stuck. In the week before a test we switch to review."
      },
      {
        q: "Can we change the lesson time during exams?",
        a: "Yes, as long as we know ahead of time. Send us the exam schedule when it comes out and we'll move lessons around it."
      }
    ],
    nearby: ["toronto", "brampton"]
  },
  {
    slug: "vaughan",
    city: "Vaughan",
    metaTitle: "Tutoring in Vaughan, Grade 9 to University",
    metaDescription:
      "Online tutoring in Vaughan for math, physics, chemistry, biology and French, Grade 9 to university. Woodbridge, Maple, Thornhill. (437) 777-4828.",
    intro:
      "We tutor Vaughan students online in math, the sciences, French and computer science, from Grade 9 to first-year university. Lessons are 60 minutes a week, one-on-one or in a small group.",
    schoolsIntro:
      "York Region schools teach the same Ontario courses but don't always take the units in the same order. Send us the outline and the last test, and lessons will follow your student's class. High schools in Vaughan:",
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
    ],
    notesHeading: "Tutoring that fits a Vaughan week",
    notes: [
      {
        title: "No drive across the city",
        body: "Kleinburg to Thornhill at five o'clock can take as long as the lesson. Students in Woodbridge, Maple, Concord, Thornhill, Kleinburg and Vellore Village log in from home, and the whole hour goes to the course."
      },
      {
        title: "Grade 12 sciences and math",
        body: "[SPH4U physics](/subjects/sph4u-physics-tutoring), [SCH4U chemistry](/subjects/sch4u-chemistry-tutoring), [MHF4U](/subjects/advanced-functions-tutoring) and [MCV4U](/subjects/calculus-vectors-tutoring) are often taken in the same year. If two of them are slipping, we'd start with the one that has the next test."
      }
    ],
    faqs: [
      {
        q: "Do tutors come to homes in Vaughan?",
        a: "No. Every lesson is online, with video and a shared screen that both the tutor and the student write on."
      },
      {
        q: "Can a few friends from the same school learn together?",
        a: "Yes, if they're in the same grade and the same course. PAL's Circle takes three or four students, so friends from one class make a good group."
      },
      {
        q: "Our school just gave back midterm marks. Is it too late in the semester?",
        a: "Midterm is a sensible time to start. About half the course is still to come, and the midterm shows which earlier units need another look."
      }
    ],
    nearby: ["toronto", "markham", "brampton"]
  },
  {
    slug: "markham",
    city: "Markham",
    metaTitle: "Tutoring in Markham, Grade 9 to University",
    metaDescription:
      "Online tutoring for Markham students, Grade 9 to first-year university: math, chemistry, physics, biology and French. Call (437) 777-4828.",
    intro:
      "Weekly online lessons for Markham students, whether they are catching up on a unit or trying to move a good mark higher. Grade 9 to first-year university, one-on-one or in a small group.",
    schoolsIntro:
      "Your student's teacher decides the order of units and how tests are marked, so that's what we work from. High schools in Markham:",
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
    ],
    notesHeading: "What students come to us for",
    notes: [
      {
        title: "Moving a good mark higher",
        body: "A student with an 85 needs a different lesson from a student with a 55. We go through the last test line by line and look at where the missing marks went. Usually it's explanations, units and the last part of long questions, and practice can be aimed at those."
      },
      {
        title: "Fixing one unit",
        body: "If one unit went badly, we go back to it for a few lessons while keeping up with what the class is doing now. That's easier in October than in January."
      }
    ],
    faqs: [
      {
        q: "Can you help with a summer school or online credit?",
        a: "Yes. Summer courses move fast and tests come every few days, so we'd plan on two or three lessons a week."
      },
      {
        q: "Is there somewhere in Markham where lessons take place?",
        a: "No, we teach online only. Students in Unionville, Cornell, Milliken, Berczy Village and Greensborough all join from home."
      },
      {
        q: "Can my student work ahead of the class?",
        a: "Yes, once the current unit is solid. Seeing a topic once before the teacher covers it makes the class easier to follow."
      }
    ],
    nearby: ["toronto", "vaughan"]
  },
  {
    slug: "brampton",
    city: "Brampton",
    metaTitle: "Tutoring in Brampton, Grade 9 to University",
    metaDescription:
      "Online tutoring for Brampton students in math, sciences, French and computer science, Grade 9 to first-year university. Call (437) 777-4828.",
    intro:
      "Online tutoring for Brampton students from Grade 9 to first-year university. One tutor and one time each week, working on the course your student is taking now.",
    schoolsIntro:
      "We tutor students from the Peel public and Catholic boards. High schools in Brampton include:",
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
    ],
    notesHeading: "Good to know",
    notes: [
      {
        title: "What a student needs at home",
        body: "A laptop or tablet with a camera and a microphone, a quiet spot, and a way to show written work. A phone propped over the page is fine for that."
      },
      {
        title: "Before the first lesson",
        body: "Send us the course outline and a photo of the last test. The tutor reads both ahead of time, so the first hour goes to teaching."
      }
    ],
    faqs: [
      {
        q: "Do you tutor college-stream courses such as MCT4C or MAP4C?",
        a: "Call and tell us the code. Most of what we do is university stream, but we'll look for a tutor for any Ontario course."
      },
      {
        q: "Can we meet the tutor in Brampton?",
        a: "Not in person. Lessons are online, so your student meets the tutor over video from Springdale, Bramalea, Mount Pleasant or anywhere else in the city."
      },
      {
        q: "Two of my children need help. Can they share a tutor?",
        a: "They can have the same tutor if it's the same subject, but each needs their own lesson. Small groups are for students in the same grade and course."
      }
    ],
    nearby: ["mississauga", "vaughan", "toronto"]
  }
];

export function getLocation(slug: string): CityContent | undefined {
  return locations.find((l) => l.slug === slug);
}

export const locationSlugs = locations.map((l) => l.slug);
