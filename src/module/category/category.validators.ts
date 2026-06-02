import IndexValidators from "../../utils/index.validators";
import { body } from "express-validator";

export default class CategoryValidators extends IndexValidators {
    static createValidator() {
        return [this.nameValidator()];
    }
    static updateValidator() {
        return [body("name").optional().isString().withMessage("Enter a valid name")];
    }
}
