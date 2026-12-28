'use strict';

import { BaseDocument, loopar } from 'loopar';
import { toRows } from '../../../pwl-setup/shared/utils.ts';
import type definition from './pwl-process.def.ts';

/** Stages a unit (a vehicle) moves through at the stations, in order. */
export default interface PwlProcess extends FieldsOf<typeof definition> {}
declare global { interface LooparDocuments extends Record<(typeof definition)["name"], PwlProcess> {} }

export default class PwlProcess extends BaseDocument {
  constructor(props) {
    super(props);
  }

  async beforeSave() {
    const stages = toRows(await this.stages).filter((s) => String(s.stage || '').trim());
    if (!stages.length) loopar.throw('Add at least one stage.');
    const seen = new Set<any>();
    for (const s of stages) {
      s.stage = String(s.stage).trim();
      const key = s.stage.toLowerCase();
      if (seen.has(key)) loopar.throw(`Stage "${s.stage}" appears twice.`);
      seen.add(key);
    }
    this.stages = stages;
  }
}
