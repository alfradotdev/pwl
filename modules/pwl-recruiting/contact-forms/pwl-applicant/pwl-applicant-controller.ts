'use strict';

import { BaseContactFormController } from 'loopar';

/** Pipeline moves (including Hire) go through the generic `transition` action. */
export default class PwlApplicantController extends BaseContactFormController {
  constructor(props) {
    super(props);
  }
}
