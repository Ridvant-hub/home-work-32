// ==================== DEMO DATA ====================
// Вбудовані дані про фільми для роботи БЕЗ API ключа

const DEMO_MOVIES = {
    "matrix": {
        Search: [
            {
                Title: "The Matrix",
                Year: "1999",
                imdbID: "tt0133093",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg"
            },
            {
                Title: "The Matrix Reloaded",
                Year: "2003",
                imdbID: "tt0234215",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BODE0MzZhZTgtYzkwYi00YmI5LThlZWYtOWRmNWE5ODk0NzMxXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg"
            },
            {
                Title: "The Matrix Revolutions",
                Year: "2003",
                imdbID: "tt0242653",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BNzNlZTZjMDctZjYwNi00NzljLWIwN2QtZWZmYmJiYzQ0MTk2XkEyXkFqcGdeQXVyNTAyODkwOQ@@._V1_SX300.jpg"
            },
            {
                Title: "The Matrix Resurrections",
                Year: "2021",
                imdbID: "tt10838180",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BMGJkNDJlZWUtOGM1Ni00YjNkLThiM2QtY2ZjMzQxMTIxNWNmXkEyXkFqcGdeQXVyMDM2NDM2MQ@@._V1_SX300.jpg"
            }
        ],
        totalResults: "4"
    },
    "avatar": {
        Search: [
            {
                Title: "Avatar",
                Year: "2009",
                imdbID: "tt0499549",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BZDA0OGQxNTItMDZkMC00N2UyLTg3MzMtYTJmNjg3Nzk5MzRiXkEyXkFqcGdeQXVyMjUzOTY1NTc@._V1_SX300.jpg"
            },
            {
                Title: "Avatar: The Way of Water",
                Year: "2022",
                imdbID: "tt1630029",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BYjhiNjBlODctY2ZiOC00YjVlLWFlNzAtNTVhNzM1YjI1NzMxXkEyXkFqcGdeQXVyMjQxNTE1MDA@._V1_SX300.jpg"
            },
            {
                Title: "Avatar: The Last Airbender",
                Year: "2005–2008",
                imdbID: "tt0417299",
                Type: "series",
                Poster: "https://m.media-amazon.com/images/M/MV5BODc5YTBhMTItMjhkNi00ZTIxLWI0YjAtNTZmOTY0YjRlZGQ0XkEyXkFqcGdeQXVyODUwNjEzMzg@._V1_SX300.jpg"
            }
        ],
        totalResults: "3"
    },
    "titanic": {
        Search: [
            {
                Title: "Titanic",
                Year: "1997",
                imdbID: "tt0120338",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BMDdmZGU3NDQtY2E5My00ZTliLWIzOTUtMTY4ZGI1YjdiNjk3XkEyXkFqcGdeQXVyNTA4NzY1MzY@._V1_SX300.jpg"
            }
        ],
        totalResults: "1"
    },
    "inception": {
        Search: [
            {
                Title: "Inception",
                Year: "2010",
                imdbID: "tt1375666",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg"
            }
        ],
        totalResults: "1"
    },
    "interstellar": {
        Search: [
            {
                Title: "Interstellar",
                Year: "2014",
                imdbID: "tt0816692",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg"
            }
        ],
        totalResults: "1"
    },
    "breaking bad": {
        Search: [
            {
                Title: "Breaking Bad",
                Year: "2008–2013",
                imdbID: "tt0903747",
                Type: "series",
                Poster: "https://m.media-amazon.com/images/M/MV5BYmQ4YWMxYjUtNjZmYi00MDQ1LWFjMjMtNjA5ZDdiYjdiODU5XkEyXkFqcGdeQXVyMTMzNDExODE5._V1_SX300.jpg"
            }
        ],
        totalResults: "1"
    },
    "dark knight": {
        Search: [
            {
                Title: "The Dark Knight",
                Year: "2008",
                imdbID: "tt0468569",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg"
            },
            {
                Title: "The Dark Knight Rises",
                Year: "2012",
                imdbID: "tt1345836",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BMTk4ODQzNDY3Ml5BMl5BanBnXkFtZTcwODA0NTM4Nw@@._V1_SX300.jpg"
            }
        ],
        totalResults: "2"
    },
    "game of thrones": {
        Search: [
            {
                Title: "Game of Thrones",
                Year: "2011–2019",
                imdbID: "tt0944947",
                Type: "series",
                Poster: "https://m.media-amazon.com/images/M/MV5BN2IzYzBiOTQtNGZmMi00NDI5LTgxMzMtN2EzZjA1NjhlOGMxXkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_SX300.jpg"
            }
        ],
        totalResults: "1"
    },
    "star wars": {
        Search: [
            {
                Title: "Star Wars: Episode IV - A New Hope",
                Year: "1977",
                imdbID: "tt0076759",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BOTA5NjhiOTAtZWM0ZC00MWNhLThiMzEtZDFkOTk2OTU1ZDJkXkEyXkFqcGdeQXVyMTA4NDI1NTQx._V1_SX300.jpg"
            },
            {
                Title: "Star Wars: Episode V - The Empire Strikes Back",
                Year: "1980",
                imdbID: "tt0080684",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BYmU1NDRjNDgtMzhiMi00NjZmLTg5NGItZDNiZjU5NTU4OTE0XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg"
            },
            {
                Title: "Star Wars: Episode VI - Return of the Jedi",
                Year: "1983",
                imdbID: "tt0086190",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BOWZlMjFiYzgtMTUzNC00Y2IzLTk1NTMtZmNhMTczNTk0ODk1XkEyXkFqcGdeQXVyNTAyODkwOQ@@._V1_SX300.jpg"
            }
        ],
        totalResults: "3"
    },
    "marvel": {
        Search: [
            {
                Title: "Avengers: Endgame",
                Year: "2019",
                imdbID: "tt4154796",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_SX300.jpg"
            },
            {
                Title: "Avengers: Infinity War",
                Year: "2018",
                imdbID: "tt4154756",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BMjMxNjY2MDU1OV5BMl5BanBnXkFtZTgwNzY1MTUwNTM@._V1_SX300.jpg"
            },
            {
                Title: "Iron Man",
                Year: "2008",
                imdbID: "tt0371746",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BMTczNTI2ODUwOF5BMl5BanBnXkFtZTcwMTU0NTIzMw@@._V1_SX300.jpg"
            },
            {
                Title: "Spider-Man: No Way Home",
                Year: "2021",
                imdbID: "tt10872600",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BZWMyYzFjYTYtNTRjYi00OGExLWE2YzgtOGRmYjAxZTU3NzBiXkEyXkFqcGdeQXVyMzQ0MzA0NTM@._V1_SX300.jpg"
            },
            {
                Title: "Black Panther",
                Year: "2018",
                imdbID: "tt1825683",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BMTg1MTY2MjYzNV5BMl5BanBnXkFtZTgwMTc4NTMwNDI@._V1_SX300.jpg"
            },
            {
                Title: "Thor: Ragnarok",
                Year: "2017",
                imdbID: "tt3501632",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BMjMyNDkzMzI1OF5BMl5BanBnXkFtZTgwODcxODg5MjI@._V1_SX300.jpg"
            },
            {
                Title: "Guardians of the Galaxy",
                Year: "2014",
                imdbID: "tt2015381",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BNDIzMTk4NDYtMjg5OS00ZGI0LWJhZDYtMzdmZGY1YWU5ZGNkXkEyXkFqcGdeQXVyMTI5NzUyNDkw._V1_SX300.jpg"
            },
            {
                Title: "Doctor Strange",
                Year: "2016",
                imdbID: "tt1211837",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BNjgwNzAzNjk1Nl5BMl5BanBnXkFtZTgwMzQ2NjI1OTE@._V1_SX300.jpg"
            },
            {
                Title: "Captain America: Civil War",
                Year: "2016",
                imdbID: "tt3498820",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BMjQ0MTgyNjAxMV5BMl5BanBnXkFtZTgwNjUzMDkyODE@._V1_SX300.jpg"
            },
            {
                Title: "The Avengers",
                Year: "2012",
                imdbID: "tt0848228",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BNDYxNjQyMjAtNTdiOS00NGYwLWFmNTAtNThmYjU5ZGI2YTI1XkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg"
            }
        ],
        totalResults: "10"
    },
    "popular": {
        Search: [
            {
                Title: "The Shawshank Redemption",
                Year: "1994",
                imdbID: "tt0111161",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2YzZC00NmNlLWJiNDMtZDViZWM2MzIxZDYwXkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_SX300.jpg"
            },
            {
                Title: "The Godfather",
                Year: "1972",
                imdbID: "tt0068646",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwNi00MTYxLWJmNWYtYzZlODY3ZTk3OTFlXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg"
            },
            {
                Title: "The Dark Knight",
                Year: "2008",
                imdbID: "tt0468569",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg"
            },
            {
                Title: "Pulp Fiction",
                Year: "1994",
                imdbID: "tt0110912",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BNGNhMDIzZTUtNTBlZi00MTRlLWFjM2ItYzViMjE3YzI5MjljXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg"
            },
            {
                Title: "Forrest Gump",
                Year: "1994",
                imdbID: "tt0109830",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BNWIwODRlZTUtY2U3ZS00Yzg1LWJhNzYtMmZiYmEyNmU1NjMzXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg"
            },
            {
                Title: "Fight Club",
                Year: "1999",
                imdbID: "tt0137523",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BNDIzNDU0YzEtYzE5Ni00ZjlkLTk5ZjgtNjM3NWE4YzA3Nzk3XkEyXkFqcGdeQXVyMjUzOTY1NTc@._V1_SX300.jpg"
            },
            {
                Title: "The Lord of the Rings: The Return of the King",
                Year: "2003",
                imdbID: "tt0167260",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BNzA5ZDNlZWMtM2NhNS00NDJjLTk4NDItYTRmY2EwMWZlMTY3XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg"
            },
            {
                Title: "The Lord of the Rings: The Fellowship of the Ring",
                Year: "2001",
                imdbID: "tt0120737",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BN2EyZjM3NzUtNWUzMi00MTgxLWI0NTctMzY4M2VlOTdjZWRiXkEyXkFqcGdeQXVyNDUzOTQ5MjY@._V1_SX300.jpg"
            },
            {
                Title: "The Lord of the Rings: The Two Towers",
                Year: "2002",
                imdbID: "tt0167261",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BZGMxZTdjZmYtMmE2Ni00ZTdkLWI5NTgtNjlmMjBiNzU2MmI5XkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg"
            },
            {
                Title: "Gladiator",
                Year: "2000",
                imdbID: "tt0172495",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BMDliMmNhNDEtODUyOS00MjNlLTgxODEtN2U3NzIxMGVkZTA1L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg"
            },
            {
                Title: "The Matrix",
                Year: "1999",
                imdbID: "tt0133093",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg"
            },
            {
                Title: "Saving Private Ryan",
                Year: "1998",
                imdbID: "tt0120815",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BZjhkMDM4MWItZTVjOC00ZDRhLThmYTAtM2I5NzBmNmNlMzI1XkEyXkFqcGdeQXVyNDYyMDk5MTU@._V1_SX300.jpg"
            },
            {
                Title: "Jurassic Park",
                Year: "1993",
                imdbID: "tt0107290",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BMjM2MDgxMDg0Nl5BMl5BanBnXkFtZTgwNTM2OTM5NDE@._V1_SX300.jpg"
            },
            {
                Title: "The Lion King",
                Year: "1994",
                imdbID: "tt0110357",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BYTYxNGMyZTYtMjE3MS00MzNjLWFjNmYtMDk3N2FmM2JiM2M1XkEyXkFqcGdeQXVyNjY5NDU4NzI@._V1_SX300.jpg"
            },
            {
                Title: "Back to the Future",
                Year: "1985",
                imdbID: "tt0088763",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BZmU0M2Y1OGUtZjIxNi00ZjBkLTg1MjgtOWIyNThiZWIwYjRiXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg"
            },
            {
                Title: "The Silence of the Lambs",
                Year: "1991",
                imdbID: "tt0102926",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BNjNhZTk0ZmEtNjJhMi00YzFlLWE1MmEtYzM1M2ZmMGMwMTU4XkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg"
            },
            {
                Title: "Se7en",
                Year: "1995",
                imdbID: "tt0114369",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BOTUwODM5MTctZjczMi00OTk4LTg3NWUtNmVhMTAzNTNjYjcyXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg"
            },
            {
                Title: "The Green Mile",
                Year: "1999",
                imdbID: "tt0120689",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BMTUxMzQyNjA5MF5BMl5BanBnXkFtZTYwOTU2NTY3._V1_SX300.jpg"
            },
            {
                Title: "The Prestige",
                Year: "2006",
                imdbID: "tt0482571",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BMjA4NDI0MTIxNF5BMl5BanBnXkFtZTYwNTM0MzY2._V1_SX300.jpg"
            },
            {
                Title: "Memento",
                Year: "2000",
                imdbID: "tt0209144",
                Type: "movie",
                Poster: "https://m.media-amazon.com/images/M/MV5BZTcyNjk1MjgtOWI3Mi00YzQwLWI5MTktMzY4ZmI2NDAyNzYzXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg"
            }
        ],
        totalResults: "20"
    }
};

// Детальна інформація про фільми
const DEMO_DETAILS = {
    "tt0133093": {
        Title: "The Matrix",
        Year: "1999",
        Rated: "R",
        Released: "31 Mar 1999",
        Runtime: "136 min",
        Genre: "Action, Sci-Fi",
        Director: "Lana Wachowski, Lilly Wachowski",
        Writer: "Lilly Wachowski, Lana Wachowski",
        Actors: "Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss",
        Plot: "When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth--the life he knows is the elaborate deception of an evil cyber-intelligence.",
        Language: "English",
        Country: "United States, Australia",
        Awards: "Won 4 Oscars. 42 wins & 52 nominations total",
        Poster: "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg",
        imdbRating: "8.7",
        imdbVotes: "1,900,000",
        imdbID: "tt0133093",
        Type: "movie",
        Response: "True"
    },
    "tt0499549": {
        Title: "Avatar",
        Year: "2009",
        Rated: "PG-13",
        Released: "18 Dec 2009",
        Runtime: "162 min",
        Genre: "Action, Adventure, Fantasy",
        Director: "James Cameron",
        Writer: "James Cameron",
        Actors: "Sam Worthington, Zoe Saldana, Sigourney Weaver",
        Plot: "A paraplegic Marine dispatched to the moon Pandora on a unique mission becomes torn between following his orders and protecting the world he feels is his home.",
        Language: "English, Spanish",
        Country: "United States, United Kingdom",
        Awards: "Won 3 Oscars. 89 wins & 131 nominations total",
        Poster: "https://m.media-amazon.com/images/M/MV5BZDA0OGQxNTItMDZkMC00N2UyLTg3MzMtYTJmNjg3Nzk5MzRiXkEyXkFqcGdeQXVyMjUzOTY1NTc@._V1_SX300.jpg",
        imdbRating: "7.9",
        imdbVotes: "1,300,000",
        imdbID: "tt0499549",
        Type: "movie",
        Response: "True"
    },
    "tt0120338": {
        Title: "Titanic",
        Year: "1997",
        Rated: "PG-13",
        Released: "19 Dec 1997",
        Runtime: "194 min",
        Genre: "Drama, Romance",
        Director: "James Cameron",
        Writer: "James Cameron",
        Actors: "Leonardo DiCaprio, Kate Winslet, Billy Zane",
        Plot: "A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the luxurious, ill-fated R.M.S. Titanic.",
        Language: "English, Swedish, Italian, French",
        Country: "United States, Mexico",
        Awards: "Won 11 Oscars. 126 wins & 83 nominations total",
        Poster: "https://m.media-amazon.com/images/M/MV5BMDdmZGU3NDQtY2E5My00ZTliLWIzOTUtMTY4ZGI1YjdiNjk3XkEyXkFqcGdeQXVyNTA4NzY1MzY@._V1_SX300.jpg",
        imdbRating: "7.9",
        imdbVotes: "1,200,000",
        imdbID: "tt0120338",
        Type: "movie",
        Response: "True"
    },
    "tt1375666": {
        Title: "Inception",
        Year: "2010",
        Rated: "PG-13",
        Released: "16 Jul 2010",
        Runtime: "148 min",
        Genre: "Action, Adventure, Sci-Fi",
        Director: "Christopher Nolan",
        Writer: "Christopher Nolan",
        Actors: "Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page",
        Plot: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O., but his tragic past may doom the project and his team to disaster.",
        Language: "English, Japanese, French",
        Country: "United States, United Kingdom",
        Awards: "Won 4 Oscars. 157 wins & 220 nominations total",
        Poster: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
        imdbRating: "8.8",
        imdbVotes: "2,400,000",
        imdbID: "tt1375666",
        Type: "movie",
        Response: "True"
    },
    "tt0816692": {
        Title: "Interstellar",
        Year: "2014",
        Rated: "PG-13",
        Released: "07 Nov 2014",
        Runtime: "169 min",
        Genre: "Adventure, Drama, Sci-Fi",
        Director: "Christopher Nolan",
        Writer: "Jonathan Nolan, Christopher Nolan",
        Actors: "Matthew McConaughey, Anne Hathaway, Jessica Chastain",
        Plot: "When Earth becomes uninhabitable in the future, a farmer and ex-NASA pilot, Joseph Cooper, is tasked to pilot a spacecraft, along with a team of researchers, to find a new planet for humans.",
        Language: "English",
        Country: "United States, United Kingdom, Canada",
        Awards: "Won 1 Oscar. 44 wins & 148 nominations total",
        Poster: "https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg",
        imdbRating: "8.7",
        imdbVotes: "1,900,000",
        imdbID: "tt0816692",
        Type: "movie",
        Response: "True"
    },
    "tt0468569": {
        Title: "The Dark Knight",
        Year: "2008",
        Rated: "PG-13",
        Released: "18 Jul 2008",
        Runtime: "152 min",
        Genre: "Action, Crime, Drama",
        Director: "Christopher Nolan",
        Writer: "Jonathan Nolan, Christopher Nolan, David S. Goyer",
        Actors: "Christian Bale, Heath Ledger, Aaron Eckhart",
        Plot: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
        Language: "English, Mandarin",
        Country: "United States, United Kingdom",
        Awards: "Won 2 Oscars. 164 wins & 164 nominations total",
        Poster: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg",
        imdbRating: "9.0",
        imdbVotes: "2,700,000",
        imdbID: "tt0468569",
        Type: "movie",
        Response: "True"
    },
    "tt0903747": {
        Title: "Breaking Bad",
        Year: "2008–2013",
        Rated: "TV-MA",
        Released: "20 Jan 2008",
        Runtime: "49 min",
        Genre: "Crime, Drama, Thriller",
        Director: "N/A",
        Writer: "Vince Gilligan",
        Actors: "Bryan Cranston, Anna Gunn, Aaron Paul",
        Plot: "A chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine with a former student in order to secure his family's future.",
        Language: "English, Spanish",
        Country: "United States",
        Awards: "Won 16 Primetime Emmys. 169 wins & 247 nominations total",
        Poster: "https://m.media-amazon.com/images/M/MV5BYmQ4YWMxYjUtNjZmYi00MDQ1LWFjMjMtNjA5ZDdiYjdiODU5XkEyXkFqcGdeQXVyMTMzNDExODE5._V1_SX300.jpg",
        imdbRating: "9.5",
        imdbVotes: "2,000,000",
        imdbID: "tt0903747",
        Type: "series",
        Response: "True"
    }
};

// Функція пошуку в демо-даних
function searchDemoMovies(query) {
    const lowerQuery = query.toLowerCase().trim();
    
    // Пряме співпадіння
    if (DEMO_MOVIES[lowerQuery]) {
        return { Response: "True", ...DEMO_MOVIES[lowerQuery] };
    }
    
    // Часткове співпадіння
    for (const key in DEMO_MOVIES) {
        if (key.includes(lowerQuery) || lowerQuery.includes(key)) {
            return { Response: "True", ...DEMO_MOVIES[key] };
        }
    }
    
    // Пошук по назвах фільмів
    const allMovies = [];
    for (const key in DEMO_MOVIES) {
        allMovies.push(...DEMO_MOVIES[key].Search);
    }
    
    const matchedMovies = allMovies.filter(movie => 
        movie.Title.toLowerCase().includes(lowerQuery)
    );
    
    if (matchedMovies.length > 0) {
        return {
            Response: "True",
            Search: matchedMovies.slice(0, 10),
            totalResults: matchedMovies.length.toString()
        };
    }
    
    return {
        Response: "False",
        Error: "Movie not found!"
    };
}

// Функція отримання деталей
function getDemoMovieDetails(imdbID) {
    if (DEMO_DETAILS[imdbID]) {
        return DEMO_DETAILS[imdbID];
    }
    
    return {
        Response: "False",
        Error: "Movie not found!"
    };
}

