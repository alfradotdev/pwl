'use strict';

/**
 * What the pwl app keeps derived from its transactions, reset after Clear data
 * (core/document/clear-data.ts empties the records; this runs once it has).
 */

import { loopar } from 'loopar';

export default {
  async after({ entities }: Record<string, any>) {
    const cleared = new Set<any>(entities);

    // A unit's position on the line comes from its events: with none left it hasn't started.
    if (cleared.has('Pwl Unit Event') && !cleared.has('Pwl Unit') && loopar.getRef('Pwl Unit')) {
      await loopar.db.qx()('Pwl Unit').update({ current_stage: null, current_station: null, last_event_at: null });
    }
  },
};
