'use strict';

import { BaseDocument } from 'loopar';
import type definition from './pwl-process-stage.def.ts';

export default interface PwlProcessStage extends FieldsOf<typeof definition> {}
declare global { interface LooparDocuments extends Record<(typeof definition)["name"], PwlProcessStage> {} }

export default class PwlProcessStage extends BaseDocument {
  constructor(props) {
    super(props);
  }
}
