'use strict';

import { BaseDocument } from 'loopar';
import type definition from './capability-statement.def.ts';

export default interface CapabilityStatement extends FieldsOf<typeof definition> {}
declare global { interface LooparDocuments extends Record<(typeof definition)["name"], CapabilityStatement> {} }

export default class CapabilityStatement extends BaseDocument {
  constructor(props) {
    super(props);
  }
}
