// controller/workplace.controller.js
/* ==================================================================== *
 *  POST /api/v1/order/validate-workplace
 *
 *  Step 1 of the WordPress "Work in West Hollywood" page. Checks ONLY
 *  that the workplace address is on the City of West Hollywood street
 *  list. Creates nothing. createOrder re-checks the same address when the
 *  order is placed, so this answer is a convenience, never a pass.
 *
 *  Called server-to-server by WordPress with the x-internal-key header
 *  (WordPress throttles visitors itself).
 *
 *  body:  { streetAddress, businessName? }
 *  200 :  { success: true,  data: { eligible, matchedAddress, street,
 *                                   houseNumber, listStatus }, message }
 *         { success: false, data: { eligible: false, reason }, message }
 * ==================================================================== */
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import {
  checkWehoStreetAddress,
  wehoStreetMessage,
} from "../utils/wehoStreetList.js";

export const validateWorkplace = asyncHandler(async (req, res) => {
  const streetAddress = String(req.body?.streetAddress || "").trim();

  if (!streetAddress || streetAddress.length > 120) {
    const msg =
      "Please enter the full street address, starting with the building number (e.g. 8300 Santa Monica Blvd).";
    return res
      .status(200)
      .json(new ApiResponse(400, { eligible: false, reason: "invalid" }, msg));
  }

  const check = checkWehoStreetAddress(streetAddress);

  if (!check.ok) {
    return res
      .status(200)
      .json(
        new ApiResponse(
          400,
          { eligible: false, reason: check.reason },
          wehoStreetMessage(check, { workplace: true }),
        ),
      );
  }

  return res.status(200).json(
    new ApiResponse(
      200,
      {
        eligible: true,
        matchedAddress: check.matchedAddress,
        street: check.street,
        houseNumber: check.houseNumber,
        listStatus: check.status, // "in" | "partial"
      },
      "Workplace verified",
    ),
  );
});
