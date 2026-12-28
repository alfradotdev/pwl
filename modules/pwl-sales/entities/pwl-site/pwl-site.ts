'use strict';

import { BaseDocument, loopar, Op } from 'loopar';
import { siteNames } from '../../../pwl-setup/shared/sites.ts';
import type definition from './pwl-site.def.ts';

/**
 * A client location the agency staffs. The place is the erp Customer
 * Address in `customer_address` (one of the client's Customer); the site
 * keeps the agency's data: its client and status. Its title
 * (selects, prints, lists) and its select search follow the location title.
 */
export default interface PwlSite extends FieldsOf<typeof definition> {}
declare global { interface LooparDocuments extends Record<(typeof definition)["name"], PwlSite> {} }

export default class PwlSite extends BaseDocument {
  constructor(props) {
    super(props);
  }

  async beforeSave() {
    if (!this.customer_address || !this.client) return;
    const customer = await loopar.db.getValue('Pwl Client', 'customer', this.client, { ifNotFound: null });
    const owner = await loopar.db.getValue('Customer Address', 'customer', this.customer_address, { ifNotFound: null });
    if (owner && customer && owner !== customer) loopar.throw(`Location ${this.customer_address} is not an address of the client's customer.`);
    const other = (await loopar.db.getAll('Pwl Site', ['name'], { customer_address: this.customer_address })).find((s) => s.name !== this.name);
    if (other) loopar.throw(`Location ${this.customer_address} already is site ${other.name}.`);
  }

  /** Titles of some sites: their location's title. */
  async titlesFor(names?) {
    return Object.fromEntries(await siteNames([...names]));
  }

  async getValueDescriptive(name?) {
    return (await siteNames([name])).get(name);
  }

  /** Locations whose title matches the select search, read before the (sync) condition is built. */
  #searchPlaces = null;

  buildConditionToSelect(q = null) {
    if (q === null || q === '') return {};
    const like = { [Op.like]: `%${q}%` };
    const places = this.#searchPlaces || [];
    return places.length ? { [Op.or]: [{ name: like }, { customer_address: { [Op.in]: places } }] } : { name: like };
  }

  /** Select search by site code or location title; rows carry `title` as their title. */
  async getListToSelectElement(q = null) {
    this.#searchPlaces = q
      ? (await loopar.db.getAll('Customer Address', ['name'], { title: { [Op.like]: `%${q}%` } })).map((a) => a.name)
      : null;
    const result = await super.getListToSelectElement(q);
    const titles = await siteNames(result.rows.map((r) => r.name));
    return {
      ...result,
      title_fields: ['title'],
      rows: result.rows.map((r) => ({ ...r, title: titles.get(r.name) })),
    };
  }
}
