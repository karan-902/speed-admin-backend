import App from "./config/app.configuration.js";
import { port } from "./config/env.configuration.js";

class Server {
  private app: App;
  constructor() {
    this.app = new App();
    this.start();
  }
  public async start() {
    this.app.listen(port);
  }
}

new Server();
