import { body, query, param } from "express-validator";

export default class IndexValidators {
    static paramIdValidator() {
        return param("id").notEmpty().withMessage("id is required");
    }
    static queryIdValidator() {
        return query("id").notEmpty().withMessage("id is required");
    }
    static bodyIdValidator() {
        return body("id").notEmpty().withMessage("id is required");
    }
    static queryStatusValidator() {
        return query("status").notEmpty().withMessage("status is required");
    }
    static spotlightQueryValidator() {
        return query("spotlight").notEmpty().withMessage("spotlight is required");
    }
    static archiveQueryValidator() {
        return query("archive").notEmpty().withMessage("archive is required");
    }
    static publicIdValidator() {
        return query("public_id").notEmpty().withMessage("public_id is required");
    }
    static firstNameValidator() {
        return body("first_name")
            .notEmpty()
            .withMessage("first_name is required")
            .isString()
            .withMessage("the first_name you entered is not valid");
    }
    static lastNameValidator() {
        return body("last_name")
            .notEmpty()
            .withMessage("last_name is required")
            .isString()
            .withMessage("the last_name you entered is not valid");
    }
    static emailValidator() {
        return body("email")
            .notEmpty()
            .withMessage("email is required")
            .isEmail()
            .withMessage("the email you entered is not valid");
    }
    static passwordValidator() {
        return body("password")
            .notEmpty()
            .withMessage("password is required")
            .isString()
            .withMessage("the password you entered is not valid")
            .isLength({ min: 8 })
            .withMessage("password should be atleast 8 characters");
    }
    static phoneValidator() {
        return body("phone")
            .notEmpty()
            .withMessage("phone number is required")
            .isInt()
            .withMessage("the phone number you entered is not valid");
    }
    static addressValidator() {
        return [
            body("addresses")
                .isArray({ min: 1 })
                .withMessage("At least one address is required"),
            body("addresses.*.fullName").notEmpty().withMessage("fullName is required"),
            body("addresses.*.phone").notEmpty().withMessage("phone is required"),
            body("addresses.*.addressLine").notEmpty().withMessage("addressLine is required"),
            body("addresses.*.city").notEmpty().withMessage("city is required"),
            body("addresses.*.state").notEmpty().withMessage("state is required"),
            body("addresses.*.pincode").notEmpty().withMessage("pincode is required"),
            body("addresses.*.country").notEmpty().withMessage("country is required"),
        ];
    }
    static nameValidator() {
        return body("name").notEmpty().withMessage("name is required");
    }
    static descriptionValidator() {
        return body("description").notEmpty().withMessage("description is required");
    }
    static priceValidator() {
        return body("price").notEmpty().withMessage("price is required");
    }
    static stockValidator() {
        return body("stock").notEmpty().withMessage("stock is required");
    }
    static imagesValidator() {
        return body("images")
            .notEmpty()
            .withMessage("images are required")
            .isArray({ min: 1 })
            .withMessage("product should have at least one image");
    }
    static thumbnailValidator() {
        return body("thumbnail").notEmpty().withMessage("thumbnail is required");
    }
}
