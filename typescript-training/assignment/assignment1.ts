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