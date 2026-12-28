'use strict';

import { BaseDocument } from 'loopar';
import type definition from './pwl-unit.def.ts';

export default interface PwlUnit extends FieldsOf<typeof definition> {}
declare global { interface LooparDocuments extends Record<(typeof definition)["name"], PwlUnit> {} }

export default class PwlUnit extends BaseDocument {
  constructor(props) {
    super(props);
  }
}
