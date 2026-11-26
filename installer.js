'use strict';

import fs from 'fs';
import { CoreInstaller, loopar } from 'loopar';

const STATEMENT = 'Capability Statement';
const SEEDED = ['models', 'contacts'];

export default class installer extends CoreInstaller {
    constructor(props) {
        super(props);
    }

    async install(...args) {
        const result = await super.install(...args);
        await this.#statementRows();
        return result;
    }

    /**
     * The installer writes a record's own fields, not its child tables: the
     * capability statement's service models and contacts come from
     * installer.json here, only while the record has none (rows edited in
     * the desk stay). Idempotent.
     */
    async #statementRows() {
        try {
            if (!loopar.getRef(STATEMENT, false)) return;
            const { documents = {} } = JSON.parse(fs.readFileSync(new URL('./installer.json', import.meta.url), 'utf8'));
            for (const [key, data] of Object.entries(documents)) {
                if (!key.startsWith(`${STATEMENT}:`)) continue;
                const doc = await loopar.getDocument(STATEMENT, data.name, null, { ifNotFound: null });
                if (!doc) continue;
                let changed = false;
                for (const table of SEEDED) {
                    const rows = await doc[table];
                    const current = Array.isArray(rows) ? rows : loopar.utils.isJSON(rows) ? JSON.parse(rows) : [];
                    if (current.length || !Array.isArray(data[table]) || !data[table].length) continue;
                    doc[table] = data[table];
                    changed = true;
                }
                if (changed) await doc.save({ validate: false, forceChildren: true });
            }
        } catch (e) {
            console.error('[pwl] capability statement rows not seeded:', e.message);
        }
    }
}
