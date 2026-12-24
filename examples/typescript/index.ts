import { mulberry32, type Random, shuffled } from "@johnmorrisdotca/tane";

const random: Random = mulberry32(42);
const order: string[] = shuffled(random, ["Ada", "Grace", "Alan", "Edsger", "Barbara", "Donald"]);
console.log(order.join(" "));
