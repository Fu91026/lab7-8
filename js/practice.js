// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Example of using it (you can delete this line):
show("Warm-up page is working");

// Task 1: Variables
// Task 1: store a name, a city and a visit counter, then show them in a template string.
const myName = "Sam";
const myCity = "Toronto";
let visits = 0;
visits += 1;
show(`Hello, ${myName} from ${myCity}. Visits: ${visits}.`);

// Task 2: Function and if (ticketLabel)
// Task 2: ticketLabel returns Child, Adult or Senior based on the age given.
function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  }
  if (age < 65) {
    return "Adult";
  }
  return "Senior";
}

show(`Age 8: ${ticketLabel(8)}`);
show(`Age 30: ${ticketLabel(30)}`);
show(`Age 70: ${ticketLabel(70)}`);

// Task 3: Array of places
// Task 3: make an array of 5 places, show the count, the last place, then every place.
const places = ["CN Tower", "High Park", "Casa Loma", "Distillery District", "Toronto Islands"];
show(`Number of places: ${places.length}`);
show(`Last place: ${places[places.length - 1]}`);
for (const place of places) {
  show(`Place: ${place}`);
}

// Task 4: Array of objects
// Task 4: make an array of 4 objects and use a loop to show each one as "Title: $price".
const menuItems = [
  { title: "Latte", category: "Drinks", price: 4 },
  { title: "Cookie", category: "Snacks", price: 2 },
  { title: "Chicken Wrap", category: "Meals", price: 9 },
  { title: "Water", category: "Drinks", price: 0 }
];
for (const menuItem of menuItems) {
  show(`${menuItem.title}: $${menuItem.price}`);
}

// Task 5: Function with a loop (totalPrice)
// Task 5: totalPrice adds up the price of every object in the array it receives.
function totalPrice(items) {
  let total = 0;
  for (const item of items) {
    total += item.price;
  }
  return total;
}

show(`Total price: $${totalPrice(menuItems)}`);