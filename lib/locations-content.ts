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
      "Online tutoring for Toronto students in math, sciences, French and computer science, Grade 9 to first-year university. Call (437) 777-4828.",
    intro:
      "Online tutoring for students across Toronto, from Etobicoke to Scarborough. Grade 9 to first-year university, one-on-one or in a small group.",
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
      "Online tutoring for Mississauga students in math, physics, chemistry, biology and French, Grade 9 to first-year university. Call (437) 777-4828.",
    intro:
      "Online tutoring for students in Port Credit, Erin Mills, Streetsville, Meadowvale and the rest of Mississauga. Grade 9 to first-year university, one-on-one or in a small group.",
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
      "Online tutoring in Vaughan for math, physics, chemistry, biology and French, Grade 9 to university. Woodbridge, Maple, Thornhill. (437) 777-4828.",
    intro:
      "Online tutoring for students in Woodbridge, Maple, Thornhill, Concord and Kleinburg. Grade 9 to first-year university, one-on-one or in a small group.",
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
      "Online tutoring for Markham students, Grade 9 to first-year university: math, chemistry, physics, biology and French. Call (437) 777-4828.",
    intro:
      "Online tutoring for students in Unionville, Cornell, Milliken, Berczy Village and Greensborough. Grade 9 to first-year university, one-on-one or in a small group.",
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
      "Online tutoring for Brampton students in math, sciences, French and computer science, Grade 9 to first-year university. Call (437) 777-4828.",
    intro:
      "Online tutoring for students in Bramalea, Springdale, Mount Pleasant and the rest of Brampton. Grade 9 to first-year university, one-on-one or in a small group.",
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
