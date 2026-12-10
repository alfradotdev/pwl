'use strict';

import { BaseDocument } from 'loopar';
import type definition from './capability-statement-model.def.ts';

export default interface CapabilityStatementModel extends FieldsOf<typeof definition> {}
declare global { interface LooparDocuments extends Record<(typeof definition)["name"], CapabilityStatementModel> {} }

export default class CapabilityStatementModel extends BaseDocument {
  constructor(props) {
    super(props);
  }
}
