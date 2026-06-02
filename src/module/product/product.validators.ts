import IndexValidators from "../../utils/index.validators";
import { body } from "express-validator";

export default class ProductValidators extends IndexValidators {
    static createValidator() {
        return [
            this.nameValidator(),
            this.descriptionValidator(),
            this.priceValidator(),
            this.stockValidator(),
            this.imagesValidator(),
            this.thumbnailValidator(),
        ];
    }
    static updateValidator() {
        return [
            body("name").optional().isString().withMessage("Enter a valid name"),
            body("description").optional().isString().withMessage("Enter a valid description"),
            body("price").optional().isNumeric().withMessage("Enter a valid price"),
            body("stock").optional().isNumeric().withMessage("Enter a valid stock"),
            body("images").optional().isArray({ min: 1 }).withMessage("Enter valid images"),
        ];
    }
    static archiveValidator() {
        return [this.archiveQueryValidator()];
    }
    static spotlightValidator() {
        return [this.spotlightQueryValidator()];
    }
}
