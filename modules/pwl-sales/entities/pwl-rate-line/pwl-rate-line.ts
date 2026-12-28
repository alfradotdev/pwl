'use strict';

import { BaseDocument } from 'loopar';
import type definition from './pwl-rate-line.def.ts';

export default interface PwlRateLine extends FieldsOf<typeof definition> {}
declare global { interface LooparDocuments extends Record<(typeof definition)["name"], PwlRateLine> {} }

export default class PwlRateLine extends BaseDocument {
  constructor(props) {
    super(props);
  }
}
