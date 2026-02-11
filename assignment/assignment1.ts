//1. Temperature of a city in degrees Celsius: 25.5

type TemperatureOfACityinDegreesCelsius = { 
    city: string; 
    temperatureCelsius: number; 
};

const temp: TemperatureOfACityinDegreesCelsius = { 
    city: "Hyderabad", 
    temperatureCelsius: 25.5 
};

console.log("Temperature of a city in degrees Celsius: ", temp);


//2. Whether a customer has placed an order: true or false

type CustomerHasplacedAnOrder = { 
    customerName: string; 
    hasPlacedOrder: boolean; 
}; 

    const customer: CustomerHasplacedAnOrder =
    { 
    customerName: "Mahesh",
    hasPlacedOrder: true 
};
console.log ("customer has placed an order: ", customer);


//3. Person's phone number: "123-456-7890"

type PersonPhoneNumber= { 
     phoneNumber: string;
};
const number: PersonPhoneNumber = { 
    phoneNumber: "+91-8886566337" 
};

console.log("PersonPhoneNumber: ", number);

//4. Amount of money in a customer's bank account: 1000.50

type CustomerBankAccount = {
    customerName: string; 
    balance: number;
}; 
const customer1: CustomerBankAccount = { 
    customerName: "Uma Mahesh", 
    balance: 1000.50 
};

console.log("CustomerBankAccount: ", customer1);


//5. Person's email address: "john.doe@example.com"

type PersonEmailAddress = { 
    name: string; 
    email: string; 
};

const person: PersonEmailAddress = { 
    name: "John Doe", 
    email: "john.doe@example.com" 
};

console.log("PersonEmailAddress: ", person);

// 6. Coordinates of a location (latitude, longitude): 37.7749, -122.4194

type CoordinatesOfALocation = { 
    name: string; 
    latitude: number; 
    longitude: number; 
};

const text: CoordinatesOfALocation = { 
    name: "Hyderabad", 
    latitude: 37.7749, 
    longitude: -122.4194 };
console.log("CoordinatesOfALocation: ", text);

//7. Person's marital status: true or false

type PersonMaritalStatus = { 
    name: string; 
    isMarried: boolean;
};
const person1: PersonMaritalStatus = { 
    name: "UmaMahesh", 
    isMarried: true 
};
console.log("PersonMaritalStatus: ", person1);

//8. Person's occupation: "Software Engineer"

type PersonOccupation = { 
    name: string; 
    occupation: string; 
};
const person2: PersonOccupation = { 
    name: "Rahul Mehta", 
    occupation: "Software Engineer" 
};

console.log("PersonOccupation: ", person2);

//9. Person's favourite colour: "Blue"

type PersonFavouriteColour = { 
    name: string; 
    favouriteColour: string; 
}; 
const person3: PersonFavouriteColour = { 
    name: "Raju", 
    favouriteColour: "Blue" 
};

console.log("PersonFavouriteColour: ", person3);

//10. Current year: 2023

type Year = { 
    year: number; 
};

const CurrentYear: Year = { 
    year: 2023 
};

console.log("CurrentYear:", CurrentYear);

//11. Number of followers on a social media platform: 1,000,000

type NumberOfFollowersOnASocialMediaPlatform = { 
    username: string; 
    followers: number; 
};
const profile: NumberOfFollowersOnASocialMediaPlatform = { 
    username: "Uma Reddy", 
    followers: 1000000 
};

console.log("NumberOfFollowersOnASocialMediaPlatform: ", profile);

//12. Rating of a movie: 7.5

type RatingOfAMovie = { 
    title: string;
    rating: number; 
};

const ROM: RatingOfAMovie = { 
    title: "India", 
    rating: 7.5 
};

console.log("RatingOfAMovie: ", ROM);

//13.Person's blood type: 'A'

type PersonBloodType = { 
    name: string; 
    bloodType: string;
};

const person4: PersonBloodType = { 
    name: "Maheswara Reddy", 
    bloodType: "A+" 
};

console.log("PersonBloodType: ", person4);

//14.Title of a book: "To Kill a Mockingbird"

type TitleOfABook = { 
    title: string; 
    author?: string;
};

const book: TitleOfABook = { 
    title: "The Man of power" 
};

console.log("TitleOfABook: ", book);

//15.Number of employees in a company: 500

type NumberOfEmployeesInACompany = { 
    name: string; 
    employees: number;
};

const company: NumberOfEmployeesInACompany = { 
    name: "Tech Solutions", 
    employees: 500 
};

console.log("NumberOfEmployeesInACompany: ", company);


