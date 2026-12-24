import "@angular/compiler";
import { provideZonelessChangeDetection } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { OrderComponent } from "./order.component";

void bootstrapApplication(OrderComponent, { providers: [provideZonelessChangeDetection()] });
