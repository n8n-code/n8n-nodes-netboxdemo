# @n8n-dev/n8n-nodes-netboxdemo

![netboxdemo Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-netboxdemo.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-netboxdemo)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing netboxdemo API integrations by hand.**

Every time you connect n8n to netboxdemo, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to netboxdemo took 5 minutes, not half a day?**

This node gives you **7+ resources** out of the box: **Circuits**, **Dcim**, **Extras**, **Ipam**, **Secrets**, and 2 more: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-netboxdemo
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-netboxdemo`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **netboxdemo API** → paste your API key
3. Drag the **netboxdemo** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

| Resource | Operations |
|----------|------------|
| Circuits | Get circuits circuit terminations list, Post circuits circuit terminations create, Delete circuits circuit terminations delete, Get circuits circuit terminations read, Patch circuits circuit terminations partial update, Put circuits circuit terminations update, Get circuits circuit types list, Post circuits circuit types create, Delete circuits circuit types delete, Get circuits circuit types read, Patch circuits circuit types partial update, Put circuits circuit types update, Get circuits circuits list, Post circuits circuits create, Delete circuits circuits delete, Get circuits circuits read, Patch circuits circuits partial update, Put circuits circuits update, Get circuits providers list, Post circuits providers create, Delete circuits providers delete, Get circuits providers read, Patch circuits providers partial update, Put circuits providers update, Get circuits providers graphs |
| Dcim | Get dcim cables list, Post dcim cables create, Delete dcim cables delete, Get dcim cables read, Patch dcim cables partial update, Put dcim cables update, Get dcim connected device list, Get dcim console connections list, Get dcim console port templates list, Post dcim console port templates create, Delete dcim console port templates delete, Get dcim console port templates read, Patch dcim console port templates partial update, Put dcim console port templates update, Get dcim console ports list, Post dcim console ports create, Delete dcim console ports delete, Get dcim console ports read, Patch dcim console ports partial update, Put dcim console ports update, Get dcim console ports trace, Get dcim console server port templates list, Post dcim console server port templates create, Delete dcim console server port templates delete, Get dcim console server port templates read, Patch dcim console server port templates partial update, Put dcim console server port templates update, Get dcim console server ports list, Post dcim console server ports create, Delete dcim console server ports delete, Get dcim console server ports read, Patch dcim console server ports partial update, Put dcim console server ports update, Get dcim console server ports trace, Get dcim device bay templates list, Post dcim device bay templates create, Delete dcim device bay templates delete, Get dcim device bay templates read, Patch dcim device bay templates partial update, Put dcim device bay templates update, Get dcim device bays list, Post dcim device bays create, Delete dcim device bays delete, Get dcim device bays read, Patch dcim device bays partial update, Put dcim device bays update, Get dcim device roles list, Post dcim device roles create, Delete dcim device roles delete, Get dcim device roles read, Patch dcim device roles partial update, Put dcim device roles update, Get dcim device types list, Post dcim device types create, Delete dcim device types delete, Get dcim device types read, Patch dcim device types partial update, Put dcim device types update, Get dcim devices list, Post dcim devices create, Delete dcim devices delete, Get dcim devices read, Patch dcim devices partial update, Put dcim devices update, Get dcim devices graphs, Get dcim devices napalm, Get dcim front port templates list, Post dcim front port templates create, Delete dcim front port templates delete, Get dcim front port templates read, Patch dcim front port templates partial update, Put dcim front port templates update, Get dcim front ports list, Post dcim front ports create, Delete dcim front ports delete, Get dcim front ports read, Patch dcim front ports partial update, Put dcim front ports update, Get dcim front ports trace, Get dcim interface connections list, Get dcim interface templates list, Post dcim interface templates create, Delete dcim interface templates delete, Get dcim interface templates read, Patch dcim interface templates partial update, Put dcim interface templates update, Get dcim interfaces list, Post dcim interfaces create, Delete dcim interfaces delete, Get dcim interfaces read, Patch dcim interfaces partial update, Put dcim interfaces update, Get dcim interfaces graphs, Get dcim interfaces trace, Get dcim inventory items list, Post dcim inventory items create, Delete dcim inventory items delete, Get dcim inventory items read, Patch dcim inventory items partial update, Put dcim inventory items update, Get dcim manufacturers list, Post dcim manufacturers create, Delete dcim manufacturers delete, Get dcim manufacturers read, Patch dcim manufacturers partial update, Put dcim manufacturers update, Get dcim platforms list, Post dcim platforms create, Delete dcim platforms delete, Get dcim platforms read, Patch dcim platforms partial update, Put dcim platforms update, Get dcim power connections list, Get dcim power feeds list, Post dcim power feeds create, Delete dcim power feeds delete, Get dcim power feeds read, Patch dcim power feeds partial update, Put dcim power feeds update, Get dcim power outlet templates list, Post dcim power outlet templates create, Delete dcim power outlet templates delete, Get dcim power outlet templates read, Patch dcim power outlet templates partial update, Put dcim power outlet templates update, Get dcim power outlets list, Post dcim power outlets create, Delete dcim power outlets delete, Get dcim power outlets read, Patch dcim power outlets partial update, Put dcim power outlets update, Get dcim power outlets trace, Get dcim power panels list, Post dcim power panels create, Delete dcim power panels delete, Get dcim power panels read, Patch dcim power panels partial update, Put dcim power panels update, Get dcim power port templates list, Post dcim power port templates create, Delete dcim power port templates delete, Get dcim power port templates read, Patch dcim power port templates partial update, Put dcim power port templates update, Get dcim power ports list, Post dcim power ports create, Delete dcim power ports delete, Get dcim power ports read, Patch dcim power ports partial update, Put dcim power ports update, Get dcim power ports trace, Get dcim rack groups list, Post dcim rack groups create, Delete dcim rack groups delete, Get dcim rack groups read, Patch dcim rack groups partial update, Put dcim rack groups update, Get dcim rack reservations list, Post dcim rack reservations create, Delete dcim rack reservations delete, Get dcim rack reservations read, Patch dcim rack reservations partial update, Put dcim rack reservations update, Get dcim rack roles list, Post dcim rack roles create, Delete dcim rack roles delete, Get dcim rack roles read, Patch dcim rack roles partial update, Put dcim rack roles update, Get dcim racks list, Post dcim racks create, Delete dcim racks delete, Get dcim racks read, Patch dcim racks partial update, Put dcim racks update, Get dcim racks elevation, Get dcim rear port templates list, Post dcim rear port templates create, Delete dcim rear port templates delete, Get dcim rear port templates read, Patch dcim rear port templates partial update, Put dcim rear port templates update, Get dcim rear ports list, Post dcim rear ports create, Delete dcim rear ports delete, Get dcim rear ports read, Patch dcim rear ports partial update, Put dcim rear ports update, Get dcim rear ports trace, Get dcim regions list, Post dcim regions create, Delete dcim regions delete, Get dcim regions read, Patch dcim regions partial update, Put dcim regions update, Get dcim sites list, Post dcim sites create, Delete dcim sites delete, Get dcim sites read, Patch dcim sites partial update, Put dcim sites update, Get dcim sites graphs, Get dcim virtual chassis list, Post dcim virtual chassis create, Delete dcim virtual chassis delete, Get dcim virtual chassis read, Patch dcim virtual chassis partial update, Put dcim virtual chassis update |
| Extras | Get extras custom field choices list, Get extras custom field choices read, Get extras config contexts list, Post extras config contexts create, Delete extras config contexts delete, Get extras config contexts read, Patch extras config contexts partial update, Put extras config contexts update, Get extras export templates list, Post extras export templates create, Delete extras export templates delete, Get extras export templates read, Patch extras export templates partial update, Put extras export templates update, Get extras graphs list, Post extras graphs create, Delete extras graphs delete, Get extras graphs read, Patch extras graphs partial update, Put extras graphs update, Get extras image attachments list, Post extras image attachments create, Delete extras image attachments delete, Get extras image attachments read, Patch extras image attachments partial update, Put extras image attachments update, Get extras object changes list, Get extras object changes read, Get extras reports list, Get extras reports read, Post extras reports run, Get extras scripts list, Get extras scripts read, Get extras tags list, Post extras tags create, Delete extras tags delete, Get extras tags read, Patch extras tags partial update, Put extras tags update |
| Ipam | Get ipam aggregates list, Post ipam aggregates create, Delete ipam aggregates delete, Get ipam aggregates read, Patch ipam aggregates partial update, Put ipam aggregates update, Get ipam ip addresses list, Post ipam ip addresses create, Delete ipam ip addresses delete, Get ipam ip addresses read, Patch ipam ip addresses partial update, Put ipam ip addresses update, Get ipam prefixes list, Post ipam prefixes create, Delete ipam prefixes delete, Get ipam prefixes read, Patch ipam prefixes partial update, Put ipam prefixes update, Get ipam prefixes available ips read, Post ipam prefixes available ips create, Get a convenience method for returning available child prefixes within a parent, Post a convenience method for returning available child prefixes within a parent, Get ipam rirs list, Post ipam rirs create, Delete ipam rirs delete, Get ipam rirs read, Patch ipam rirs partial update, Put ipam rirs update, Get ipam roles list, Post ipam roles create, Delete ipam roles delete, Get ipam roles read, Patch ipam roles partial update, Put ipam roles update, Get ipam services list, Post ipam services create, Delete ipam services delete, Get ipam services read, Patch ipam services partial update, Put ipam services update, Get ipam vlan groups list, Post ipam vlan groups create, Delete ipam vlan groups delete, Get ipam vlan groups read, Patch ipam vlan groups partial update, Put ipam vlan groups update, Get ipam vlans list, Post ipam vlans create, Delete ipam vlans delete, Get ipam vlans read, Patch ipam vlans partial update, Put ipam vlans update, Get ipam vrfs list, Post ipam vrfs create, Delete ipam vrfs delete, Get ipam vrfs read, Patch ipam vrfs partial update, Put ipam vrfs update |
| Secrets | Get this endpoint can be used to generate a new rsa key pair the keys are returned in pem format, Post secrets get session key create, Get secrets secret roles list, Post secrets secret roles create, Delete secrets secret roles delete, Get secrets secret roles read, Patch secrets secret roles partial update, Put secrets secret roles update, Get secrets secrets list, Post secrets secrets create, Delete secrets secrets delete, Get secrets secrets read, Patch secrets secrets partial update, Put secrets secrets update |
| Tenancy | Get tenancy tenant groups list, Post tenancy tenant groups create, Delete tenancy tenant groups delete, Get tenancy tenant groups read, Patch tenancy tenant groups partial update, Put tenancy tenant groups update, Get tenancy tenants list, Post tenancy tenants create, Delete tenancy tenants delete, Get tenancy tenants read, Patch tenancy tenants partial update, Put tenancy tenants update |
| Virtualization | Get virtualization cluster groups list, Post virtualization cluster groups create, Delete virtualization cluster groups delete, Get virtualization cluster groups read, Patch virtualization cluster groups partial update, Put virtualization cluster groups update, Get virtualization cluster types list, Post virtualization cluster types create, Delete virtualization cluster types delete, Get virtualization cluster types read, Patch virtualization cluster types partial update, Put virtualization cluster types update, Get virtualization clusters list, Post virtualization clusters create, Delete virtualization clusters delete, Get virtualization clusters read, Patch virtualization clusters partial update, Put virtualization clusters update, Get virtualization interfaces list, Post virtualization interfaces create, Delete virtualization interfaces delete, Get virtualization interfaces read, Patch virtualization interfaces partial update, Put virtualization interfaces update, Get virtualization virtual machines list, Post virtualization virtual machines create, Delete virtualization virtual machines delete, Get virtualization virtual machines read, Patch virtualization virtual machines partial update, Put virtualization virtual machines update |

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from netboxdemo docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official netboxdemo OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **netboxdemo** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the netboxdemo API updates, this node updates too.

---

## Support This Project

If this node saved you hours of work, consider supporting continued development, new APIs, better error handling, and faster updates.

[![Keep It Moving.](https://crypto-donate.insidexofficial.workers.dev/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0/badge)](https://n8n-code.github.io/membership/#/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0)

---

## License

MIT © [kelvinzer0](https://github.com/n8n-code)
