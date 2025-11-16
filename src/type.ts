const names: readonly string[] = ["hey"];

console.log(names);
let bitchNiggas: [number, number, string];
bitchNiggas = [5, 6, "hello world"];
console.log(bitchNiggas);

bitchNiggas.push("hello nigga", 5, "anyi anokwaya");

const practicingTuple: readonly [number, string] = [5, "hello world"];
console.log(practicingTuple);

const car: { name: string; model: number,make:number} = {
  name: "toyota",
  model: 999,
  make: 8,
};
console.log(car);

type car = string
function carType (code:string|number){
    console.log({code})
}
carType(400)

function print( { dividen, divisor }: { dividen: number; divisor: number; }) {

   return dividen/divisor;

}

console.log(print)
