'use strict';

import { PageController } from 'loopar';
import { managerClients, managerClient } from '../../../pwl-setup/shared/manager.ts';

const input = (c?) => ({ ...(c.query || {}), ...(c.body || {}), ...(c.data || {}) });

/**
 * Operations Manager (pwl-setup/shared/manager.js):
 *   clients → the clients with their number of sites
 *   client  → { client } its sites, their stations and today's shifts
 */
export default class PwlOperationsManagerController extends PageController {
  async actionClients() { return { clients: await managerClients() }; }
  async actionClient() { return await managerClient(input(this).client); }
}
