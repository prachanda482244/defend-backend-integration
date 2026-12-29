import { Router } from "express";
import {
  createOrder,
  updateSubscription,
  getAll30DaysAgoOrder,
  removeDuplicateOrders,
  getDuplicateOrders,
  addIsRenewableField,
  confirmOrder,
  backfillSyncStatus,
  syncMonthlyToNewSheet,
  validateAddressOnly,
} from "../controller/order.controller.js";
import { validateWorkplace } from "../controller/workplace.controller.js";

const orderRouter = Router();

orderRouter.route("/").post(createOrder).get(getAll30DaysAgoOrder);
orderRouter.post("/confirm", confirmOrder);
orderRouter.post("/validate-address", validateAddressOnly);
orderRouter.post("/validate-workplace", validateWorkplace);

orderRouter
  .route("/r-g/duplicates-orders")
  .delete(removeDuplicateOrders)
  .get(getDuplicateOrders);
orderRouter.route("/:orderId").put(updateSubscription);
orderRouter.route("/add-field").post(addIsRenewableField);
orderRouter.route("/backfill-sync-status").post(backfillSyncStatus);
orderRouter.route("/sync-monthly-sheet").post(syncMonthlyToNewSheet);
export default orderRouter;
