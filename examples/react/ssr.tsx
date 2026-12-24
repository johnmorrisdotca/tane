import { renderToString } from "react-dom/server";
import { Order } from "./order";

console.log(renderToString(<Order />));
