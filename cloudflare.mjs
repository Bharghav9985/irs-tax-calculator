import { Container, getContainer } from "@cloudflare/containers";

export class AppContainer extends Container {
  defaultPort = 8080;
  sleepAfter = "5m";
  envVars = {

  };
}

export default {
  fetch(request, env) {
    return getContainer(env.APP_CONTAINER).fetch(request);
  },
};
