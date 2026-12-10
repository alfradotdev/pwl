'use strict';

import { BaseDocument } from 'loopar';
import type definition from './capability-statement-contact.def.ts';

export default interface CapabilityStatementContact extends FieldsOf<typeof definition> {}

export default class CapabilityStatementContact extends BaseDocument {
  constructor(props) {
    super(props);
  }
}
