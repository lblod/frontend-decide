import Route from '@ember/routing/route';
import buildUrlFromConfig from '@lblod/ember-acmidm-login/utils/build-url-from-config';
import ENV from 'frontend-decide/config/environment';

export default class AuthAcmidmRoute extends Route {
  model() {
    return { loginUrl: buildUrlFromConfig(ENV.acmidm) };
  }
}
