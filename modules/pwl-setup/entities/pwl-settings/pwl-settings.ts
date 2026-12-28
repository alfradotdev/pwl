'use strict';

import { BaseDocument } from 'loopar';
import type definition from './pwl-settings.def.ts';

export default interface PwlSettings extends FieldsOf<typeof definition> {}
declare global { interface LooparDocuments extends Record<(typeof definition)["name"], PwlSettings> {} }

export default class PwlSettings extends BaseDocument {
  constructor(props) {
    super(props);
  }
}
