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

<details>
<summary><b>Circuits</b> (25 operations)</summary>

- Get Circuits Circuit Terminations List
- Post Circuits Circuit Terminations Create
- Delete Circuits Circuit Terminations Delete
- Get Circuits Circuit Terminations Read
- Patch Circuits Circuit Terminations Partial Update
- Put Circuits Circuit Terminations Update
- Get Circuits Circuit Types List
- Post Circuits Circuit Types Create
- Delete Circuits Circuit Types Delete
- Get Circuits Circuit Types Read
- Patch Circuits Circuit Types Partial Update
- Put Circuits Circuit Types Update
- Get Circuits Circuits List
- Post Circuits Circuits Create
- Delete Circuits Circuits Delete
- Get Circuits Circuits Read
- Patch Circuits Circuits Partial Update
- Put Circuits Circuits Update
- Get Circuits Providers List
- Post Circuits Providers Create
- Delete Circuits Providers Delete
- Get Circuits Providers Read
- Patch Circuits Providers Partial Update
- Put Circuits Providers Update
- Get Circuits Providers Graphs

</details>

<details>
<summary><b>Dcim</b> (208 operations)</summary>

- Get Dcim Cables List
- Post Dcim Cables Create
- Delete Dcim Cables Delete
- Get Dcim Cables Read
- Patch Dcim Cables Partial Update
- Put Dcim Cables Update
- Get Dcim Connected Device List
- Get Dcim Console Connections List
- Get Dcim Console Port Templates List
- Post Dcim Console Port Templates Create
- Delete Dcim Console Port Templates Delete
- Get Dcim Console Port Templates Read
- Patch Dcim Console Port Templates Partial Update
- Put Dcim Console Port Templates Update
- Get Dcim Console Ports List
- Post Dcim Console Ports Create
- Delete Dcim Console Ports Delete
- Get Dcim Console Ports Read
- Patch Dcim Console Ports Partial Update
- Put Dcim Console Ports Update
- Get Dcim Console Ports Trace
- Get Dcim Console Server Port Templates List
- Post Dcim Console Server Port Templates Create
- Delete Dcim Console Server Port Templates Delete
- Get Dcim Console Server Port Templates Read
- Patch Dcim Console Server Port Templates Partial Update
- Put Dcim Console Server Port Templates Update
- Get Dcim Console Server Ports List
- Post Dcim Console Server Ports Create
- Delete Dcim Console Server Ports Delete
- Get Dcim Console Server Ports Read
- Patch Dcim Console Server Ports Partial Update
- Put Dcim Console Server Ports Update
- Get Dcim Console Server Ports Trace
- Get Dcim Device Bay Templates List
- Post Dcim Device Bay Templates Create
- Delete Dcim Device Bay Templates Delete
- Get Dcim Device Bay Templates Read
- Patch Dcim Device Bay Templates Partial Update
- Put Dcim Device Bay Templates Update
- Get Dcim Device Bays List
- Post Dcim Device Bays Create
- Delete Dcim Device Bays Delete
- Get Dcim Device Bays Read
- Patch Dcim Device Bays Partial Update
- Put Dcim Device Bays Update
- Get Dcim Device Roles List
- Post Dcim Device Roles Create
- Delete Dcim Device Roles Delete
- Get Dcim Device Roles Read
- Patch Dcim Device Roles Partial Update
- Put Dcim Device Roles Update
- Get Dcim Device Types List
- Post Dcim Device Types Create
- Delete Dcim Device Types Delete
- Get Dcim Device Types Read
- Patch Dcim Device Types Partial Update
- Put Dcim Device Types Update
- Get Dcim Devices List
- Post Dcim Devices Create
- Delete Dcim Devices Delete
- Get Dcim Devices Read
- Patch Dcim Devices Partial Update
- Put Dcim Devices Update
- Get Dcim Devices Graphs
- Get Dcim Devices Napalm
- Get Dcim Front Port Templates List
- Post Dcim Front Port Templates Create
- Delete Dcim Front Port Templates Delete
- Get Dcim Front Port Templates Read
- Patch Dcim Front Port Templates Partial Update
- Put Dcim Front Port Templates Update
- Get Dcim Front Ports List
- Post Dcim Front Ports Create
- Delete Dcim Front Ports Delete
- Get Dcim Front Ports Read
- Patch Dcim Front Ports Partial Update
- Put Dcim Front Ports Update
- Get Dcim Front Ports Trace
- Get Dcim Interface Connections List
- Get Dcim Interface Templates List
- Post Dcim Interface Templates Create
- Delete Dcim Interface Templates Delete
- Get Dcim Interface Templates Read
- Patch Dcim Interface Templates Partial Update
- Put Dcim Interface Templates Update
- Get Dcim Interfaces List
- Post Dcim Interfaces Create
- Delete Dcim Interfaces Delete
- Get Dcim Interfaces Read
- Patch Dcim Interfaces Partial Update
- Put Dcim Interfaces Update
- Get Dcim Interfaces Graphs
- Get Dcim Interfaces Trace
- Get Dcim Inventory Items List
- Post Dcim Inventory Items Create
- Delete Dcim Inventory Items Delete
- Get Dcim Inventory Items Read
- Patch Dcim Inventory Items Partial Update
- Put Dcim Inventory Items Update
- Get Dcim Manufacturers List
- Post Dcim Manufacturers Create
- Delete Dcim Manufacturers Delete
- Get Dcim Manufacturers Read
- Patch Dcim Manufacturers Partial Update
- Put Dcim Manufacturers Update
- Get Dcim Platforms List
- Post Dcim Platforms Create
- Delete Dcim Platforms Delete
- Get Dcim Platforms Read
- Patch Dcim Platforms Partial Update
- Put Dcim Platforms Update
- Get Dcim Power Connections List
- Get Dcim Power Feeds List
- Post Dcim Power Feeds Create
- Delete Dcim Power Feeds Delete
- Get Dcim Power Feeds Read
- Patch Dcim Power Feeds Partial Update
- Put Dcim Power Feeds Update
- Get Dcim Power Outlet Templates List
- Post Dcim Power Outlet Templates Create
- Delete Dcim Power Outlet Templates Delete
- Get Dcim Power Outlet Templates Read
- Patch Dcim Power Outlet Templates Partial Update
- Put Dcim Power Outlet Templates Update
- Get Dcim Power Outlets List
- Post Dcim Power Outlets Create
- Delete Dcim Power Outlets Delete
- Get Dcim Power Outlets Read
- Patch Dcim Power Outlets Partial Update
- Put Dcim Power Outlets Update
- Get Dcim Power Outlets Trace
- Get Dcim Power Panels List
- Post Dcim Power Panels Create
- Delete Dcim Power Panels Delete
- Get Dcim Power Panels Read
- Patch Dcim Power Panels Partial Update
- Put Dcim Power Panels Update
- Get Dcim Power Port Templates List
- Post Dcim Power Port Templates Create
- Delete Dcim Power Port Templates Delete
- Get Dcim Power Port Templates Read
- Patch Dcim Power Port Templates Partial Update
- Put Dcim Power Port Templates Update
- Get Dcim Power Ports List
- Post Dcim Power Ports Create
- Delete Dcim Power Ports Delete
- Get Dcim Power Ports Read
- Patch Dcim Power Ports Partial Update
- Put Dcim Power Ports Update
- Get Dcim Power Ports Trace
- Get Dcim Rack Groups List
- Post Dcim Rack Groups Create
- Delete Dcim Rack Groups Delete
- Get Dcim Rack Groups Read
- Patch Dcim Rack Groups Partial Update
- Put Dcim Rack Groups Update
- Get Dcim Rack Reservations List
- Post Dcim Rack Reservations Create
- Delete Dcim Rack Reservations Delete
- Get Dcim Rack Reservations Read
- Patch Dcim Rack Reservations Partial Update
- Put Dcim Rack Reservations Update
- Get Dcim Rack Roles List
- Post Dcim Rack Roles Create
- Delete Dcim Rack Roles Delete
- Get Dcim Rack Roles Read
- Patch Dcim Rack Roles Partial Update
- Put Dcim Rack Roles Update
- Get Dcim Racks List
- Post Dcim Racks Create
- Delete Dcim Racks Delete
- Get Dcim Racks Read
- Patch Dcim Racks Partial Update
- Put Dcim Racks Update
- Get Dcim Racks Elevation
- Get Dcim Rear Port Templates List
- Post Dcim Rear Port Templates Create
- Delete Dcim Rear Port Templates Delete
- Get Dcim Rear Port Templates Read
- Patch Dcim Rear Port Templates Partial Update
- Put Dcim Rear Port Templates Update
- Get Dcim Rear Ports List
- Post Dcim Rear Ports Create
- Delete Dcim Rear Ports Delete
- Get Dcim Rear Ports Read
- Patch Dcim Rear Ports Partial Update
- Put Dcim Rear Ports Update
- Get Dcim Rear Ports Trace
- Get Dcim Regions List
- Post Dcim Regions Create
- Delete Dcim Regions Delete
- Get Dcim Regions Read
- Patch Dcim Regions Partial Update
- Put Dcim Regions Update
- Get Dcim Sites List
- Post Dcim Sites Create
- Delete Dcim Sites Delete
- Get Dcim Sites Read
- Patch Dcim Sites Partial Update
- Put Dcim Sites Update
- Get Dcim Sites Graphs
- Get Dcim Virtual Chassis List
- Post Dcim Virtual Chassis Create
- Delete Dcim Virtual Chassis Delete
- Get Dcim Virtual Chassis Read
- Patch Dcim Virtual Chassis Partial Update
- Put Dcim Virtual Chassis Update

</details>

<details>
<summary><b>Extras</b> (39 operations)</summary>

- Get Extras Custom Field Choices List
- Get Extras Custom Field Choices Read
- Get Extras Config Contexts List
- Post Extras Config Contexts Create
- Delete Extras Config Contexts Delete
- Get Extras Config Contexts Read
- Patch Extras Config Contexts Partial Update
- Put Extras Config Contexts Update
- Get Extras Export Templates List
- Post Extras Export Templates Create
- Delete Extras Export Templates Delete
- Get Extras Export Templates Read
- Patch Extras Export Templates Partial Update
- Put Extras Export Templates Update
- Get Extras Graphs List
- Post Extras Graphs Create
- Delete Extras Graphs Delete
- Get Extras Graphs Read
- Patch Extras Graphs Partial Update
- Put Extras Graphs Update
- Get Extras Image Attachments List
- Post Extras Image Attachments Create
- Delete Extras Image Attachments Delete
- Get Extras Image Attachments Read
- Patch Extras Image Attachments Partial Update
- Put Extras Image Attachments Update
- Get Extras Object Changes List
- Get Extras Object Changes Read
- Get Extras Reports List
- Get Extras Reports Read
- Post Extras Reports Run
- Get Extras Scripts List
- Get Extras Scripts Read
- Get Extras Tags List
- Post Extras Tags Create
- Delete Extras Tags Delete
- Get Extras Tags Read
- Patch Extras Tags Partial Update
- Put Extras Tags Update

</details>

<details>
<summary><b>Ipam</b> (58 operations)</summary>

- Get Ipam Aggregates List
- Post Ipam Aggregates Create
- Delete Ipam Aggregates Delete
- Get Ipam Aggregates Read
- Patch Ipam Aggregates Partial Update
- Put Ipam Aggregates Update
- Get Ipam Ip Addresses List
- Post Ipam Ip Addresses Create
- Delete Ipam Ip Addresses Delete
- Get Ipam Ip Addresses Read
- Patch Ipam Ip Addresses Partial Update
- Put Ipam Ip Addresses Update
- Get Ipam Prefixes List
- Post Ipam Prefixes Create
- Delete Ipam Prefixes Delete
- Get Ipam Prefixes Read
- Patch Ipam Prefixes Partial Update
- Put Ipam Prefixes Update
- Get Ipam Prefixes Available Ips Read
- Post Ipam Prefixes Available Ips Create
- Get A convenience method for returning available child prefixes within a parent
- Post A convenience method for returning available child prefixes within a parent
- Get Ipam Rirs List
- Post Ipam Rirs Create
- Delete Ipam Rirs Delete
- Get Ipam Rirs Read
- Patch Ipam Rirs Partial Update
- Put Ipam Rirs Update
- Get Ipam Roles List
- Post Ipam Roles Create
- Delete Ipam Roles Delete
- Get Ipam Roles Read
- Patch Ipam Roles Partial Update
- Put Ipam Roles Update
- Get Ipam Services List
- Post Ipam Services Create
- Delete Ipam Services Delete
- Get Ipam Services Read
- Patch Ipam Services Partial Update
- Put Ipam Services Update
- Get Ipam Vlan Groups List
- Post Ipam Vlan Groups Create
- Delete Ipam Vlan Groups Delete
- Get Ipam Vlan Groups Read
- Patch Ipam Vlan Groups Partial Update
- Put Ipam Vlan Groups Update
- Get Ipam Vlans List
- Post Ipam Vlans Create
- Delete Ipam Vlans Delete
- Get Ipam Vlans Read
- Patch Ipam Vlans Partial Update
- Put Ipam Vlans Update
- Get Ipam Vrfs List
- Post Ipam Vrfs Create
- Delete Ipam Vrfs Delete
- Get Ipam Vrfs Read
- Patch Ipam Vrfs Partial Update
- Put Ipam Vrfs Update

</details>

<details>
<summary><b>Secrets</b> (14 operations)</summary>

- Get This endpoint can be used to generate a new RSA key pair The keys are returned in PEM format
- Post Secrets Get Session Key Create
- Get Secrets Secret Roles List
- Post Secrets Secret Roles Create
- Delete Secrets Secret Roles Delete
- Get Secrets Secret Roles Read
- Patch Secrets Secret Roles Partial Update
- Put Secrets Secret Roles Update
- Get Secrets Secrets List
- Post Secrets Secrets Create
- Delete Secrets Secrets Delete
- Get Secrets Secrets Read
- Patch Secrets Secrets Partial Update
- Put Secrets Secrets Update

</details>

<details>
<summary><b>Tenancy</b> (12 operations)</summary>

- Get Tenancy Tenant Groups List
- Post Tenancy Tenant Groups Create
- Delete Tenancy Tenant Groups Delete
- Get Tenancy Tenant Groups Read
- Patch Tenancy Tenant Groups Partial Update
- Put Tenancy Tenant Groups Update
- Get Tenancy Tenants List
- Post Tenancy Tenants Create
- Delete Tenancy Tenants Delete
- Get Tenancy Tenants Read
- Patch Tenancy Tenants Partial Update
- Put Tenancy Tenants Update

</details>

<details>
<summary><b>Virtualization</b> (30 operations)</summary>

- Get Virtualization Cluster Groups List
- Post Virtualization Cluster Groups Create
- Delete Virtualization Cluster Groups Delete
- Get Virtualization Cluster Groups Read
- Patch Virtualization Cluster Groups Partial Update
- Put Virtualization Cluster Groups Update
- Get Virtualization Cluster Types List
- Post Virtualization Cluster Types Create
- Delete Virtualization Cluster Types Delete
- Get Virtualization Cluster Types Read
- Patch Virtualization Cluster Types Partial Update
- Put Virtualization Cluster Types Update
- Get Virtualization Clusters List
- Post Virtualization Clusters Create
- Delete Virtualization Clusters Delete
- Get Virtualization Clusters Read
- Patch Virtualization Clusters Partial Update
- Put Virtualization Clusters Update
- Get Virtualization Interfaces List
- Post Virtualization Interfaces Create
- Delete Virtualization Interfaces Delete
- Get Virtualization Interfaces Read
- Patch Virtualization Interfaces Partial Update
- Put Virtualization Interfaces Update
- Get Virtualization Virtual Machines List
- Post Virtualization Virtual Machines Create
- Delete Virtualization Virtual Machines Delete
- Get Virtualization Virtual Machines Read
- Patch Virtualization Virtual Machines Partial Update
- Put Virtualization Virtual Machines Update

</details>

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
