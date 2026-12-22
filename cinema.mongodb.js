// Select database
use cinemaDB

// Initial setup - run only once
db.movies.insertMany([
    {
        id: 1,
        title: "Space Voyager",
        language: "English",
        genre: "Sci-Fi",
        ticketPrice: 250,
        seatsAvailable: 40
    },
    {
        id: 2,
        title: "Dil Ka Safar",
        language: "Hindi",
        genre: "Romance",
        ticketPrice: 200,
        seatsAvailable: 0
    },
    {
        id: 3,
        title: "Laugh Riot",
        language: "Hindi",
        genre: "Comedy",
        ticketPrice: 180,
        seatsAvailable: 25
    },
    {
        id: 4,
        title: "Dark Alley",
        language: "English",
        genre: "Thriller",
        ticketPrice: 220,
        seatsAvailable: 10
    },
    {
        id: 5,
        title: "Gaon Ki Kahani",
        language: "Hindi",
        genre: "Drama",
        ticketPrice: 150,
        seatsAvailable: 30
    },
    {
        id: 6,
        title: "Jungle Quest",
        language: "English",
        genre: "Adventure",
        ticketPrice: 230,
        seatsAvailable: 0
    }
]);

// Q5: New Release
db.movies.insertOne({
    id: 7,
    title: "Time Loop",
    language: "Hindi",
    genre: "Sci-Fi",
    ticketPrice: 210,
    seatsAvailable: 35
});

db.movies.find({
    language: "Hindi"
});

// Q6: Ticket Price Search
db.movies.find(
    {
        ticketPrice: {
            $gte: 180,
            $lte: 230
        }
    },
    {
        _id: 0,
        title: 1,
        ticketPrice: 1
    }
);

// Q7: Family Shows
db.movies.find({
    genre: {
        $in: ["Comedy", "Drama"]
    },
    seatsAvailable: {
        $gt: 20
    }
}).sort({
    title: 1
});

// Q8: Price Revision
db.movies.updateMany(
    {
        language: "English"
    },
    {
        $inc: {
            ticketPrice: 20
        }
    }
);

db.movies.updateOne(
    {
        id: 1
    },
    {
        $addToSet: {
            tags: "blockbuster"
        }
    }
);

// Q9: End-of-day Seat Update
db.movies.bulkWrite([
    {
        insertOne: {
            document: {
                id: 8,
                title: "Future World",
                language: "English",
                genre: "Sci-Fi",
                ticketPrice: 240,
                seatsAvailable: 45
            }
        }
    },
    {
        updateOne: {
            filter: {
                id: 3
            },
            update: {
                $inc: {
                    seatsAvailable: -2
                }
            }
        }
    },
    {
        updateOne: {
            filter: {
                id: 25
            },
            update: {
                $set: {
                    ticketPrice: 260
                }
            },
            upsert: true
        }
    },
    {
        deleteMany: {
            filter: {
                seatsAvailable: 0
            }
        }
    }
]);

// Display final records
db.movies.find();
