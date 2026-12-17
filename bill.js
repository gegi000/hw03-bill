// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number (billText);
const leftover = (bill % friends);
const share = (bill - leftover) / friends; //whole-number share for each friend

console.log("Bill:", bill);
console.log("Friends:", friends);
console.log("Each share:", share);
console.log("Leftover:", leftover);

if (leftover === 0) {
  console.log("The bill splits evenly.");
} else {
  console.log("The bill does not split evenly.");
}  

if (wallet >= share && bill > 0) {
  console.log("Wallet has enough money and the bill is above 0.");
} else {
  console.log("Not enough money in the wallet or the bill is invalid.");
}    

// number("ten") gives NaN, because "ten" is a word, not a numeric string,
// so javaScript cannot convert it into a number.
console.log(Number("ten"));

