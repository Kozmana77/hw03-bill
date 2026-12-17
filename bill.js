// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
const share = (bill - leftover) / friends;

console.log("ანგარიში:", bill);
console.log("მეგობრები:", friends);
console.log("თითოეული იხდის:", share);
console.log("ნაშთი:", leftover);

const isEven = friends % 2 === 0;
console.log("მეგობრების რაოდენობა ლუწია?", isEven);

const isExact = leftover === 0;
console.log("ანგარიში ზუსტად იყოფა?", isExact);

const neatSplit = isExact && isEven;
console.log("ზუსტად იყოფა და მეგობრებიც ლუწია?", neatSplit);

const easySplit = isExact || isEven;
console.log("ზუსტად იყოფა ან მეგობრები ლუწია?", easySplit);

console.log("საფულეში ზუსტად წილის ტოლია?", wallet === share);

/*Number("ten") აჩვენებს NaN-ს (Not a Number).
 "ten" ასოებია და არა ციფრები, ამიტომ Number() მას რიცხვად ვერ აქცევს
და აბრუნებს NaN-ს */

console.log(Number("ten"));