import { formatDate } from "../format";
import { dueDate } from "./deadlines";
import type { Order } from "./types";

/** Things a person should look at. The app points them out and never fixes them by itself. */
export function warningsFor(order: Order, allOrders: Order[]): string[] {
  if (order.stage === "DELIVERED") return [];
  const warnings: string[] = [];

  const twins = allOrders.filter(
    (other) =>
      other.reference !== order.reference &&
      other.email === order.email &&
      other.service === order.service &&
      other.receivedOn === order.receivedOn,
  );
  if (twins.length > 0) {
    warnings.push(`Possible duplicate of ${twins.map((twin) => twin.reference).join(", ")}`);
  }
  if (order.stage === "ON_HOLD" && !order.holdReason) {
    warnings.push("On hold with no reason recorded");
  }
  if (order.neededBy && order.neededBy < dueDate(order)) {
    warnings.push(`Customer needs it by ${formatDate(order.neededBy)}, before our due date`);
  }
  return warnings;
}
