import IndexValidators from "../../utils/index.validators";
import { query } from "express-validator";
import { ORDER_STATUSES } from "./order.constants";

export default class OrderValidators extends IndexValidators {
    static updateStatusValidator() {
        return [
            query("status")
                .notEmpty()
                .withMessage("status is required")
                .isIn(ORDER_STATUSES)
                .withMessage(`status must be one of: ${ORDER_STATUSES.join(", ")}`),
        ];
    }
}
