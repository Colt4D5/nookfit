export const CLASSIFICATIONS = {
  genres: {
    fantasy: { name: "Fantasy" },
    scienceFiction: { name: "Science Fiction" },
    mystery: { name: "Mystery" },
    romance: { name: "Romance" },
    horror: { name: "Horror" },
    nonFiction: { name: "Non Fiction" }
  },
  subgenres: {
    urbanFantasy: { name: "Urban Fantasy", genre: "fantasy" },
    spaceOpera: { name: "Space Opera", genre: "scienceFiction" },
    detective: { name: "Detective", genre: "mystery" },
    historicalRomance: { name: "Historical Romance", genre: "romance" },
    psychologicalHorror: { name: "Psychological Horror", genre: "horror" },
    biography: { name: "Biography", genre: "nonFiction" }
  }
};