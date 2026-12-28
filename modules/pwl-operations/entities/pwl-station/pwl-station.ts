'use strict';

import { BaseDocument, loopar } from 'loopar';
import { toRows, num } from '../../../pwl-setup/shared/utils.ts';
import type definition from './pwl-station.def.ts';

/**
 * A scanning point (tablet/phone) at a site. It records one stage of a
 * process: every unit scanned at it moves to that stage (the check-in
 * station receives, the wash bay washes, the exit station releases).
 */
export default interface PwlStation extends FieldsOf<typeof definition> {}
declare global { interface LooparDocuments extends Record<(typeof definition)["name"], PwlStation> {} }

export default class PwlStation extends BaseDocument {
  constructor(props) {
    super(props);
  }

  async beforeSave() {
    if (!this.process) return;
    const process = await loopar.getDocument('Pwl Process', this.process);
    const stages = toRows(await process.stages).map((s) => s.stage);
    const wanted = String(this.stage || '').trim().toLowerCase();
    const stage = stages.find((s) => s.toLowerCase() === wanted);
    if (!stage) loopar.throw(`Choose the stage this station records, one of ${this.process}: ${stages.join(', ')}.`);
    this.stage = stage;
    this.undo_seconds = Math.max(0, Math.round(num(this.undo_seconds, 30)));
  }
}
