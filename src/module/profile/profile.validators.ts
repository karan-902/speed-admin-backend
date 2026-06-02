import IndexValidators from "../../utils/index.validators";

export default class ProfileValidators extends IndexValidators {
    static profileGetValidator() {
        return [this.queryIdValidator()];
    }
    static profileUpdateValidators() {
        return [this.queryIdValidator()];
    }
}
