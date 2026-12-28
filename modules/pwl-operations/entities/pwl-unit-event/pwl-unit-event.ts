'use strict';

import { BaseDocument } from 'loopar';
import type definition from './pwl-unit-event.def.ts';

export default interface PwlUnitEvent extends FieldsOf<typeof definition> {}
declare global { interface LooparDocuments extends Record<(typeof definition)["name"], PwlUnitEvent> {} }

export default class PwlUnitEvent extends BaseDocument {
  constructor(props) {
    super(props);
  }
}
