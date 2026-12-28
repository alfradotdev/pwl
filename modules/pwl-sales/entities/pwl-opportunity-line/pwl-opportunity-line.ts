'use strict';

import { BaseDocument } from 'loopar';
import type definition from './pwl-opportunity-line.def.ts';

export default interface PwlOpportunityLine extends FieldsOf<typeof definition> {}
declare global { interface LooparDocuments extends Record<(typeof definition)["name"], PwlOpportunityLine> {} }

export default class PwlOpportunityLine extends BaseDocument {
  constructor(props) {
    super(props);
  }
}
