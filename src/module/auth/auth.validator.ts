import IndexValidators from "../../utils/index.validators";

export default class AuthValidators extends IndexValidators {
  static registerValidator() {
    return [
      this.firstNameValidator(),
      this.lastNameValidator(),
      this.emailValidator(),
      this.passwordValidator(),
      this.phoneValidator(),
    ];
  }
  static loginValidator() {
    return [this.emailValidator(), this.passwordValidator()];
  }
}
