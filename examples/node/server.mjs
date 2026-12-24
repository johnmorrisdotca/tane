// A server gets the same order as the page. No DOM, no browser globals.
import { mulberry32, shuffled } from "@johnmorrisdotca/tane";

console.log(shuffled(mulberry32(42), ["Ada", "Grace", "Alan", "Edsger", "Barbara", "Donald"]).join(" "));
