import { mulberry32, shuffled } from "@johnmorrisdotca/tane";

/** The names in the order seed 42 gives, on every device. */
function showOrder(list) {
  const names = ["Ada", "Grace", "Alan", "Edsger", "Barbara", "Donald"];
  for (const name of shuffled(mulberry32(42), names)) {
    list.append(Object.assign(document.createElement("li"), { textContent: name }));
  }
}

// <ol id="order"></ol>
showOrder(document.getElementById("order"));
