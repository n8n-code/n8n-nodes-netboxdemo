import type { INodeProperties } from 'n8n-workflow';

export const ipamDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					]
				}
			},
			"options": [
				{
					"name": "Ipam Aggregates List",
					"value": "Ipam Aggregates List",
					"action": "Ipam Aggregates List",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/ipam/aggregates/"
						}
					}
				},
				{
					"name": "Ipam Aggregates Create",
					"value": "Ipam Aggregates Create",
					"action": "Ipam Aggregates Create",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ipam/aggregates/"
						}
					}
				},
				{
					"name": "Ipam Aggregates Delete",
					"value": "Ipam Aggregates Delete",
					"action": "Ipam Aggregates Delete",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/ipam/aggregates/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Ipam Aggregates Read",
					"value": "Ipam Aggregates Read",
					"action": "Ipam Aggregates Read",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/ipam/aggregates/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Ipam Aggregates Partial Update",
					"value": "Ipam Aggregates Partial Update",
					"action": "Ipam Aggregates Partial Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/ipam/aggregates/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Ipam Aggregates Update",
					"value": "Ipam Aggregates Update",
					"action": "Ipam Aggregates Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/ipam/aggregates/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Ipam Ip Addresses List",
					"value": "Ipam Ip Addresses List",
					"action": "Ipam Ip Addresses List",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/ipam/ip-addresses/"
						}
					}
				},
				{
					"name": "Ipam Ip Addresses Create",
					"value": "Ipam Ip Addresses Create",
					"action": "Ipam Ip Addresses Create",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ipam/ip-addresses/"
						}
					}
				},
				{
					"name": "Ipam Ip Addresses Delete",
					"value": "Ipam Ip Addresses Delete",
					"action": "Ipam Ip Addresses Delete",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/ipam/ip-addresses/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Ipam Ip Addresses Read",
					"value": "Ipam Ip Addresses Read",
					"action": "Ipam Ip Addresses Read",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/ipam/ip-addresses/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Ipam Ip Addresses Partial Update",
					"value": "Ipam Ip Addresses Partial Update",
					"action": "Ipam Ip Addresses Partial Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/ipam/ip-addresses/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Ipam Ip Addresses Update",
					"value": "Ipam Ip Addresses Update",
					"action": "Ipam Ip Addresses Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/ipam/ip-addresses/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Ipam Prefixes List",
					"value": "Ipam Prefixes List",
					"action": "Ipam Prefixes List",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/ipam/prefixes/"
						}
					}
				},
				{
					"name": "Ipam Prefixes Create",
					"value": "Ipam Prefixes Create",
					"action": "Ipam Prefixes Create",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ipam/prefixes/"
						}
					}
				},
				{
					"name": "Ipam Prefixes Delete",
					"value": "Ipam Prefixes Delete",
					"action": "Ipam Prefixes Delete",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/ipam/prefixes/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Ipam Prefixes Read",
					"value": "Ipam Prefixes Read",
					"action": "Ipam Prefixes Read",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/ipam/prefixes/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Ipam Prefixes Partial Update",
					"value": "Ipam Prefixes Partial Update",
					"action": "Ipam Prefixes Partial Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/ipam/prefixes/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Ipam Prefixes Update",
					"value": "Ipam Prefixes Update",
					"action": "Ipam Prefixes Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/ipam/prefixes/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Ipam Prefixes Available Ips Read",
					"value": "Ipam Prefixes Available Ips Read",
					"action": "Ipam Prefixes Available Ips Read",
					"description": "A convenience method for returning available IP addresses within a prefix. By default, the number of IPs\nreturned will be equivalent to PAGINATE_COUNT. An arbitrary limit (up to MAX_PAGE_SIZE, if set) may be passed,\nhowever results will not be paginated.\n\nThe advisory lock decorator uses a PostgreSQL advisory lock to prevent this API from being\ninvoked in parallel, which results in a race condition where multiple insertions can occur.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/ipam/prefixes/{{$parameter[\"id\"]}}/available-ips/"
						}
					}
				},
				{
					"name": "Ipam Prefixes Available Ips Create",
					"value": "Ipam Prefixes Available Ips Create",
					"action": "Ipam Prefixes Available Ips Create",
					"description": "A convenience method for returning available IP addresses within a prefix. By default, the number of IPs\nreturned will be equivalent to PAGINATE_COUNT. An arbitrary limit (up to MAX_PAGE_SIZE, if set) may be passed,\nhowever results will not be paginated.\n\nThe advisory lock decorator uses a PostgreSQL advisory lock to prevent this API from being\ninvoked in parallel, which results in a race condition where multiple insertions can occur.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ipam/prefixes/{{$parameter[\"id\"]}}/available-ips/"
						}
					}
				},
				{
					"name": "Ipam Prefixes Available Prefixes Read",
					"value": "Ipam Prefixes Available Prefixes Read",
					"action": "A convenience method for returning available child prefixes within a parent.",
					"description": "The advisory lock decorator uses a PostgreSQL advisory lock to prevent this API from being\ninvoked in parallel, which results in a race condition where multiple insertions can occur.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/ipam/prefixes/{{$parameter[\"id\"]}}/available-prefixes/"
						}
					}
				},
				{
					"name": "Ipam Prefixes Available Prefixes Create",
					"value": "Ipam Prefixes Available Prefixes Create",
					"action": "A convenience method for returning available child prefixes within a parent.",
					"description": "The advisory lock decorator uses a PostgreSQL advisory lock to prevent this API from being\ninvoked in parallel, which results in a race condition where multiple insertions can occur.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ipam/prefixes/{{$parameter[\"id\"]}}/available-prefixes/"
						}
					}
				},
				{
					"name": "Ipam Rirs List",
					"value": "Ipam Rirs List",
					"action": "Ipam Rirs List",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/ipam/rirs/"
						}
					}
				},
				{
					"name": "Ipam Rirs Create",
					"value": "Ipam Rirs Create",
					"action": "Ipam Rirs Create",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ipam/rirs/"
						}
					}
				},
				{
					"name": "Ipam Rirs Delete",
					"value": "Ipam Rirs Delete",
					"action": "Ipam Rirs Delete",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/ipam/rirs/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Ipam Rirs Read",
					"value": "Ipam Rirs Read",
					"action": "Ipam Rirs Read",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/ipam/rirs/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Ipam Rirs Partial Update",
					"value": "Ipam Rirs Partial Update",
					"action": "Ipam Rirs Partial Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/ipam/rirs/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Ipam Rirs Update",
					"value": "Ipam Rirs Update",
					"action": "Ipam Rirs Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/ipam/rirs/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Ipam Roles List",
					"value": "Ipam Roles List",
					"action": "Ipam Roles List",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/ipam/roles/"
						}
					}
				},
				{
					"name": "Ipam Roles Create",
					"value": "Ipam Roles Create",
					"action": "Ipam Roles Create",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ipam/roles/"
						}
					}
				},
				{
					"name": "Ipam Roles Delete",
					"value": "Ipam Roles Delete",
					"action": "Ipam Roles Delete",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/ipam/roles/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Ipam Roles Read",
					"value": "Ipam Roles Read",
					"action": "Ipam Roles Read",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/ipam/roles/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Ipam Roles Partial Update",
					"value": "Ipam Roles Partial Update",
					"action": "Ipam Roles Partial Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/ipam/roles/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Ipam Roles Update",
					"value": "Ipam Roles Update",
					"action": "Ipam Roles Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/ipam/roles/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Ipam Services List",
					"value": "Ipam Services List",
					"action": "Ipam Services List",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/ipam/services/"
						}
					}
				},
				{
					"name": "Ipam Services Create",
					"value": "Ipam Services Create",
					"action": "Ipam Services Create",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ipam/services/"
						}
					}
				},
				{
					"name": "Ipam Services Delete",
					"value": "Ipam Services Delete",
					"action": "Ipam Services Delete",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/ipam/services/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Ipam Services Read",
					"value": "Ipam Services Read",
					"action": "Ipam Services Read",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/ipam/services/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Ipam Services Partial Update",
					"value": "Ipam Services Partial Update",
					"action": "Ipam Services Partial Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/ipam/services/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Ipam Services Update",
					"value": "Ipam Services Update",
					"action": "Ipam Services Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/ipam/services/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Ipam Vlan Groups List",
					"value": "Ipam Vlan Groups List",
					"action": "Ipam Vlan Groups List",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/ipam/vlan-groups/"
						}
					}
				},
				{
					"name": "Ipam Vlan Groups Create",
					"value": "Ipam Vlan Groups Create",
					"action": "Ipam Vlan Groups Create",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ipam/vlan-groups/"
						}
					}
				},
				{
					"name": "Ipam Vlan Groups Delete",
					"value": "Ipam Vlan Groups Delete",
					"action": "Ipam Vlan Groups Delete",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/ipam/vlan-groups/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Ipam Vlan Groups Read",
					"value": "Ipam Vlan Groups Read",
					"action": "Ipam Vlan Groups Read",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/ipam/vlan-groups/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Ipam Vlan Groups Partial Update",
					"value": "Ipam Vlan Groups Partial Update",
					"action": "Ipam Vlan Groups Partial Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/ipam/vlan-groups/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Ipam Vlan Groups Update",
					"value": "Ipam Vlan Groups Update",
					"action": "Ipam Vlan Groups Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/ipam/vlan-groups/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Ipam Vlans List",
					"value": "Ipam Vlans List",
					"action": "Ipam Vlans List",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/ipam/vlans/"
						}
					}
				},
				{
					"name": "Ipam Vlans Create",
					"value": "Ipam Vlans Create",
					"action": "Ipam Vlans Create",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ipam/vlans/"
						}
					}
				},
				{
					"name": "Ipam Vlans Delete",
					"value": "Ipam Vlans Delete",
					"action": "Ipam Vlans Delete",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/ipam/vlans/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Ipam Vlans Read",
					"value": "Ipam Vlans Read",
					"action": "Ipam Vlans Read",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/ipam/vlans/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Ipam Vlans Partial Update",
					"value": "Ipam Vlans Partial Update",
					"action": "Ipam Vlans Partial Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/ipam/vlans/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Ipam Vlans Update",
					"value": "Ipam Vlans Update",
					"action": "Ipam Vlans Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/ipam/vlans/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Ipam Vrfs List",
					"value": "Ipam Vrfs List",
					"action": "Ipam Vrfs List",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/ipam/vrfs/"
						}
					}
				},
				{
					"name": "Ipam Vrfs Create",
					"value": "Ipam Vrfs Create",
					"action": "Ipam Vrfs Create",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ipam/vrfs/"
						}
					}
				},
				{
					"name": "Ipam Vrfs Delete",
					"value": "Ipam Vrfs Delete",
					"action": "Ipam Vrfs Delete",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/ipam/vrfs/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Ipam Vrfs Read",
					"value": "Ipam Vrfs Read",
					"action": "Ipam Vrfs Read",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/ipam/vrfs/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Ipam Vrfs Partial Update",
					"value": "Ipam Vrfs Partial Update",
					"action": "Ipam Vrfs Partial Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/ipam/vrfs/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Ipam Vrfs Update",
					"value": "Ipam Vrfs Update",
					"action": "Ipam Vrfs Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/ipam/vrfs/{{$parameter[\"id\"]}}/"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /ipam/aggregates/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates List"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates List"
					]
				}
			}
		},
		{
			"displayName": "Date Added",
			"name": "date_added",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_added",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates List"
					]
				}
			}
		},
		{
			"displayName": "Created",
			"name": "created",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "created",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates List"
					]
				}
			}
		},
		{
			"displayName": "Created Gte",
			"name": "created__gte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "created__gte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates List"
					]
				}
			}
		},
		{
			"displayName": "Created Lte",
			"name": "created__lte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "created__lte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates List"
					]
				}
			}
		},
		{
			"displayName": "Last Updated",
			"name": "last_updated",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_updated",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates List"
					]
				}
			}
		},
		{
			"displayName": "Last Updated Gte",
			"name": "last_updated__gte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_updated__gte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates List"
					]
				}
			}
		},
		{
			"displayName": "Last Updated Lte",
			"name": "last_updated__lte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_updated__lte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates List"
					]
				}
			}
		},
		{
			"displayName": "Q",
			"name": "q",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "q",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates List"
					]
				}
			}
		},
		{
			"displayName": "Family",
			"name": "family",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "family",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates List"
					]
				}
			}
		},
		{
			"displayName": "Prefix",
			"name": "prefix",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "prefix",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates List"
					]
				}
			}
		},
		{
			"displayName": "Rir ID",
			"name": "rir_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "rir_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates List"
					]
				}
			}
		},
		{
			"displayName": "Rir",
			"name": "rir",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "rir",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates List"
					]
				}
			}
		},
		{
			"displayName": "Tag",
			"name": "tag",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tag",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates List"
					]
				}
			}
		},
		{
			"displayName": "ID N",
			"name": "id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates List"
					]
				}
			}
		},
		{
			"displayName": "ID Lte",
			"name": "id__lte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__lte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates List"
					]
				}
			}
		},
		{
			"displayName": "ID Lt",
			"name": "id__lt",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__lt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates List"
					]
				}
			}
		},
		{
			"displayName": "ID Gte",
			"name": "id__gte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__gte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates List"
					]
				}
			}
		},
		{
			"displayName": "ID Gt",
			"name": "id__gt",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__gt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates List"
					]
				}
			}
		},
		{
			"displayName": "Date Added N",
			"name": "date_added__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_added__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates List"
					]
				}
			}
		},
		{
			"displayName": "Date Added Lte",
			"name": "date_added__lte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_added__lte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates List"
					]
				}
			}
		},
		{
			"displayName": "Date Added Lt",
			"name": "date_added__lt",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_added__lt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates List"
					]
				}
			}
		},
		{
			"displayName": "Date Added Gte",
			"name": "date_added__gte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_added__gte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates List"
					]
				}
			}
		},
		{
			"displayName": "Date Added Gt",
			"name": "date_added__gt",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_added__gt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates List"
					]
				}
			}
		},
		{
			"displayName": "Rir ID N",
			"name": "rir_id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "rir_id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates List"
					]
				}
			}
		},
		{
			"displayName": "Rir N",
			"name": "rir__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "rir__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates List"
					]
				}
			}
		},
		{
			"displayName": "Tag N",
			"name": "tag__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tag__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates List"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "Number of results to return per page.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates List"
					]
				}
			}
		},
		{
			"displayName": "Offset",
			"name": "offset",
			"description": "The initial index from which to return the results.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "offset",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates List"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates List"
					]
				}
			}
		},
		{
			"displayName": "POST /ipam/aggregates/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Create"
					]
				}
			}
		},
		{
			"displayName": "Created",
			"name": "created",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "created",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Create"
					]
				}
			}
		},
		{
			"displayName": "Custom Fields",
			"name": "custom_fields",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "custom_fields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Create"
					]
				}
			}
		},
		{
			"displayName": "Date Added",
			"name": "date_added",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "date_added",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Create"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Create"
					]
				}
			}
		},
		{
			"displayName": "Family",
			"name": "family",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "family",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Create"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Create"
					]
				}
			}
		},
		{
			"displayName": "Last Updated",
			"name": "last_updated",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "last_updated",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Prefix",
			"name": "prefix",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "prefix",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Rir",
			"name": "rir",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "rir",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Create"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Create"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /ipam/aggregates/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Delete"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /ipam/aggregates/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Read"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /ipam/aggregates/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Created",
			"name": "created",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "created",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Custom Fields",
			"name": "custom_fields",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "custom_fields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Date Added",
			"name": "date_added",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "date_added",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Family",
			"name": "family",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "family",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Partial Update"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Last Updated",
			"name": "last_updated",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "last_updated",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Partial Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Prefix",
			"name": "prefix",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "prefix",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Partial Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Rir",
			"name": "rir",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "rir",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /ipam/aggregates/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Update"
					]
				}
			}
		},
		{
			"displayName": "Created",
			"name": "created",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "created",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Update"
					]
				}
			}
		},
		{
			"displayName": "Custom Fields",
			"name": "custom_fields",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "custom_fields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Update"
					]
				}
			}
		},
		{
			"displayName": "Date Added",
			"name": "date_added",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "date_added",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Update"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Update"
					]
				}
			}
		},
		{
			"displayName": "Family",
			"name": "family",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "family",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Update"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Update"
					]
				}
			}
		},
		{
			"displayName": "Last Updated",
			"name": "last_updated",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "last_updated",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Prefix",
			"name": "prefix",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "prefix",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Rir",
			"name": "rir",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "rir",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Update"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Update"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Aggregates Update"
					]
				}
			}
		},
		{
			"displayName": "GET /ipam/ip-addresses/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "DNS Name",
			"name": "dns_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "dns_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Tenant Group ID",
			"name": "tenant_group_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tenant_group_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Tenant Group",
			"name": "tenant_group",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tenant_group",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Tenant ID",
			"name": "tenant_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tenant_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Tenant",
			"name": "tenant",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tenant",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Created",
			"name": "created",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "created",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Created Gte",
			"name": "created__gte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "created__gte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Created Lte",
			"name": "created__lte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "created__lte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Last Updated",
			"name": "last_updated",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_updated",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Last Updated Gte",
			"name": "last_updated__gte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_updated__gte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Last Updated Lte",
			"name": "last_updated__lte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_updated__lte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Q",
			"name": "q",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "q",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Family",
			"name": "family",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "family",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "parent",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Address",
			"name": "address",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "address",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Mask Length",
			"name": "mask_length",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "mask_length",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Vrf ID",
			"name": "vrf_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "vrf_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Vrf",
			"name": "vrf",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "vrf",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Device",
			"name": "device",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "device",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Device ID",
			"name": "device_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "device_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Virtual Machine ID",
			"name": "virtual_machine_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "virtual_machine_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Virtual Machine",
			"name": "virtual_machine",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "virtual_machine",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Interface",
			"name": "interface",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "interface",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Interface ID",
			"name": "interface_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "interface_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Assigned To Interface",
			"name": "assigned_to_interface",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "assigned_to_interface",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Role",
			"name": "role",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "role",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Tag",
			"name": "tag",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tag",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "ID N",
			"name": "id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "ID Lte",
			"name": "id__lte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__lte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "ID Lt",
			"name": "id__lt",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__lt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "ID Gte",
			"name": "id__gte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__gte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "ID Gt",
			"name": "id__gt",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__gt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "DNS Name N",
			"name": "dns_name__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "dns_name__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "DNS Name Ic",
			"name": "dns_name__ic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "dns_name__ic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "DNS Name Nic",
			"name": "dns_name__nic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "dns_name__nic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "DNS Name Iew",
			"name": "dns_name__iew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "dns_name__iew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "DNS Name Niew",
			"name": "dns_name__niew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "dns_name__niew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "DNS Name Isw",
			"name": "dns_name__isw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "dns_name__isw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "DNS Name Nisw",
			"name": "dns_name__nisw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "dns_name__nisw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "DNS Name Ie",
			"name": "dns_name__ie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "dns_name__ie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "DNS Name Nie",
			"name": "dns_name__nie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "dns_name__nie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Tenant Group ID N",
			"name": "tenant_group_id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tenant_group_id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Tenant Group N",
			"name": "tenant_group__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tenant_group__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Tenant ID N",
			"name": "tenant_id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tenant_id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Tenant N",
			"name": "tenant__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tenant__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Vrf ID N",
			"name": "vrf_id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "vrf_id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Vrf N",
			"name": "vrf__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "vrf__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Virtual Machine ID N",
			"name": "virtual_machine_id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "virtual_machine_id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Virtual Machine N",
			"name": "virtual_machine__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "virtual_machine__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Interface N",
			"name": "interface__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "interface__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Interface ID N",
			"name": "interface_id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "interface_id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Status N",
			"name": "status__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "status__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Role N",
			"name": "role__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "role__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Tag N",
			"name": "tag__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tag__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "Number of results to return per page.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Offset",
			"name": "offset",
			"description": "The initial index from which to return the results.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "offset",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses List"
					]
				}
			}
		},
		{
			"displayName": "POST /ipam/ip-addresses/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Address",
			"name": "address",
			"type": "string",
			"default": "",
			"description": "IPv4 or IPv6 address (with mask)",
			"routing": {
				"send": {
					"property": "address",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Create"
					]
				}
			}
		},
		{
			"displayName": "Created",
			"name": "created",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "created",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Create"
					]
				}
			}
		},
		{
			"displayName": "Custom Fields",
			"name": "custom_fields",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "custom_fields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Create"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Create"
					]
				}
			}
		},
		{
			"displayName": "DNS Name",
			"name": "dns_name",
			"type": "string",
			"default": "",
			"description": "Hostname or FQDN (not case-sensitive)",
			"routing": {
				"send": {
					"property": "dns_name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Create"
					]
				}
			}
		},
		{
			"displayName": "Family",
			"name": "family",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "family",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Create"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Create"
					]
				}
			}
		},
		{
			"displayName": "Interface",
			"name": "interface",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "interface",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Create"
					]
				}
			}
		},
		{
			"displayName": "Last Updated",
			"name": "last_updated",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "last_updated",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Create"
					]
				}
			}
		},
		{
			"displayName": "Nat Inside",
			"name": "nat_inside",
			"type": "number",
			"default": 0,
			"description": "The IP for which this address is the \"outside\" IP",
			"routing": {
				"send": {
					"property": "nat_inside",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Nat Outside",
			"name": "nat_outside",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "nat_outside",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Create"
					]
				}
			}
		},
		{
			"displayName": "Role",
			"name": "role",
			"type": "options",
			"default": "loopback",
			"description": "The functional role of this IP",
			"options": [
				{
					"name": "Loopback",
					"value": "loopback"
				},
				{
					"name": "Secondary",
					"value": "secondary"
				},
				{
					"name": "Anycast",
					"value": "anycast"
				},
				{
					"name": "Vip",
					"value": "vip"
				},
				{
					"name": "Vrrp",
					"value": "vrrp"
				},
				{
					"name": "Hsrp",
					"value": "hsrp"
				},
				{
					"name": "Glbp",
					"value": "glbp"
				},
				{
					"name": "Carp",
					"value": "carp"
				}
			],
			"routing": {
				"send": {
					"property": "role",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Create"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "active",
			"description": "The operational status of this IP",
			"options": [
				{
					"name": "Active",
					"value": "active"
				},
				{
					"name": "Reserved",
					"value": "reserved"
				},
				{
					"name": "Deprecated",
					"value": "deprecated"
				},
				{
					"name": "Dhcp",
					"value": "dhcp"
				}
			],
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Create"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Create"
					]
				}
			}
		},
		{
			"displayName": "Tenant",
			"name": "tenant",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "tenant",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Create"
					]
				}
			}
		},
		{
			"displayName": "Vrf",
			"name": "vrf",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "vrf",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Create"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /ipam/ip-addresses/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Delete"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /ipam/ip-addresses/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Read"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /ipam/ip-addresses/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Partial Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Address",
			"name": "address",
			"type": "string",
			"default": "",
			"description": "IPv4 or IPv6 address (with mask)",
			"routing": {
				"send": {
					"property": "address",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Created",
			"name": "created",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "created",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Custom Fields",
			"name": "custom_fields",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "custom_fields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Partial Update"
					]
				}
			}
		},
		{
			"displayName": "DNS Name",
			"name": "dns_name",
			"type": "string",
			"default": "",
			"description": "Hostname or FQDN (not case-sensitive)",
			"routing": {
				"send": {
					"property": "dns_name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Family",
			"name": "family",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "family",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Partial Update"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Interface",
			"name": "interface",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "interface",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Last Updated",
			"name": "last_updated",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "last_updated",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Nat Inside",
			"name": "nat_inside",
			"type": "number",
			"default": 0,
			"description": "The IP for which this address is the \"outside\" IP",
			"routing": {
				"send": {
					"property": "nat_inside",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Partial Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Nat Outside",
			"name": "nat_outside",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "nat_outside",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Role",
			"name": "role",
			"type": "options",
			"default": "loopback",
			"description": "The functional role of this IP",
			"options": [
				{
					"name": "Loopback",
					"value": "loopback"
				},
				{
					"name": "Secondary",
					"value": "secondary"
				},
				{
					"name": "Anycast",
					"value": "anycast"
				},
				{
					"name": "Vip",
					"value": "vip"
				},
				{
					"name": "Vrrp",
					"value": "vrrp"
				},
				{
					"name": "Hsrp",
					"value": "hsrp"
				},
				{
					"name": "Glbp",
					"value": "glbp"
				},
				{
					"name": "Carp",
					"value": "carp"
				}
			],
			"routing": {
				"send": {
					"property": "role",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "active",
			"description": "The operational status of this IP",
			"options": [
				{
					"name": "Active",
					"value": "active"
				},
				{
					"name": "Reserved",
					"value": "reserved"
				},
				{
					"name": "Deprecated",
					"value": "deprecated"
				},
				{
					"name": "Dhcp",
					"value": "dhcp"
				}
			],
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Tenant",
			"name": "tenant",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "tenant",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Vrf",
			"name": "vrf",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "vrf",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /ipam/ip-addresses/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Address",
			"name": "address",
			"type": "string",
			"default": "",
			"description": "IPv4 or IPv6 address (with mask)",
			"routing": {
				"send": {
					"property": "address",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Update"
					]
				}
			}
		},
		{
			"displayName": "Created",
			"name": "created",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "created",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Update"
					]
				}
			}
		},
		{
			"displayName": "Custom Fields",
			"name": "custom_fields",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "custom_fields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Update"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Update"
					]
				}
			}
		},
		{
			"displayName": "DNS Name",
			"name": "dns_name",
			"type": "string",
			"default": "",
			"description": "Hostname or FQDN (not case-sensitive)",
			"routing": {
				"send": {
					"property": "dns_name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Update"
					]
				}
			}
		},
		{
			"displayName": "Family",
			"name": "family",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "family",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Update"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Update"
					]
				}
			}
		},
		{
			"displayName": "Interface",
			"name": "interface",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "interface",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Update"
					]
				}
			}
		},
		{
			"displayName": "Last Updated",
			"name": "last_updated",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "last_updated",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Update"
					]
				}
			}
		},
		{
			"displayName": "Nat Inside",
			"name": "nat_inside",
			"type": "number",
			"default": 0,
			"description": "The IP for which this address is the \"outside\" IP",
			"routing": {
				"send": {
					"property": "nat_inside",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Nat Outside",
			"name": "nat_outside",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "nat_outside",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Update"
					]
				}
			}
		},
		{
			"displayName": "Role",
			"name": "role",
			"type": "options",
			"default": "loopback",
			"description": "The functional role of this IP",
			"options": [
				{
					"name": "Loopback",
					"value": "loopback"
				},
				{
					"name": "Secondary",
					"value": "secondary"
				},
				{
					"name": "Anycast",
					"value": "anycast"
				},
				{
					"name": "Vip",
					"value": "vip"
				},
				{
					"name": "Vrrp",
					"value": "vrrp"
				},
				{
					"name": "Hsrp",
					"value": "hsrp"
				},
				{
					"name": "Glbp",
					"value": "glbp"
				},
				{
					"name": "Carp",
					"value": "carp"
				}
			],
			"routing": {
				"send": {
					"property": "role",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Update"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "active",
			"description": "The operational status of this IP",
			"options": [
				{
					"name": "Active",
					"value": "active"
				},
				{
					"name": "Reserved",
					"value": "reserved"
				},
				{
					"name": "Deprecated",
					"value": "deprecated"
				},
				{
					"name": "Dhcp",
					"value": "dhcp"
				}
			],
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Update"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Update"
					]
				}
			}
		},
		{
			"displayName": "Tenant",
			"name": "tenant",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "tenant",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Update"
					]
				}
			}
		},
		{
			"displayName": "Vrf",
			"name": "vrf",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "vrf",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Update"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Ip Addresses Update"
					]
				}
			}
		},
		{
			"displayName": "GET /ipam/prefixes/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Is Pool",
			"name": "is_pool",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "is_pool",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Tenant Group ID",
			"name": "tenant_group_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tenant_group_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Tenant Group",
			"name": "tenant_group",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tenant_group",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Tenant ID",
			"name": "tenant_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tenant_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Tenant",
			"name": "tenant",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tenant",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Created",
			"name": "created",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "created",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Created Gte",
			"name": "created__gte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "created__gte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Created Lte",
			"name": "created__lte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "created__lte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Last Updated",
			"name": "last_updated",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_updated",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Last Updated Gte",
			"name": "last_updated__gte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_updated__gte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Last Updated Lte",
			"name": "last_updated__lte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_updated__lte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Q",
			"name": "q",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "q",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Family",
			"name": "family",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "family",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Prefix",
			"name": "prefix",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "prefix",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Within",
			"name": "within",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "within",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Within Include",
			"name": "within_include",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "within_include",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Contains",
			"name": "contains",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "contains",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Mask Length",
			"name": "mask_length",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "mask_length",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Vrf ID",
			"name": "vrf_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "vrf_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Vrf",
			"name": "vrf",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "vrf",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Region ID",
			"name": "region_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "region_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Region",
			"name": "region",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "region",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Site ID",
			"name": "site_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "site_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Site",
			"name": "site",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "site",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Vlan ID",
			"name": "vlan_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "vlan_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Vlan Vid",
			"name": "vlan_vid",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "vlan_vid",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Role ID",
			"name": "role_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "role_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Role",
			"name": "role",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "role",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Tag",
			"name": "tag",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tag",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "ID N",
			"name": "id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "ID Lte",
			"name": "id__lte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__lte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "ID Lt",
			"name": "id__lt",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__lt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "ID Gte",
			"name": "id__gte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__gte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "ID Gt",
			"name": "id__gt",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__gt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Tenant Group ID N",
			"name": "tenant_group_id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tenant_group_id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Tenant Group N",
			"name": "tenant_group__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tenant_group__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Tenant ID N",
			"name": "tenant_id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tenant_id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Tenant N",
			"name": "tenant__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tenant__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Vrf ID N",
			"name": "vrf_id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "vrf_id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Vrf N",
			"name": "vrf__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "vrf__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Region ID N",
			"name": "region_id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "region_id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Region N",
			"name": "region__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "region__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Site ID N",
			"name": "site_id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "site_id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Site N",
			"name": "site__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "site__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Vlan ID N",
			"name": "vlan_id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "vlan_id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Role ID N",
			"name": "role_id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "role_id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Role N",
			"name": "role__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "role__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Status N",
			"name": "status__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "status__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Tag N",
			"name": "tag__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tag__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "Number of results to return per page.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Offset",
			"name": "offset",
			"description": "The initial index from which to return the results.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "offset",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes List"
					]
				}
			}
		},
		{
			"displayName": "POST /ipam/prefixes/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Create"
					]
				}
			}
		},
		{
			"displayName": "Created",
			"name": "created",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "created",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Create"
					]
				}
			}
		},
		{
			"displayName": "Custom Fields",
			"name": "custom_fields",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "custom_fields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Create"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Create"
					]
				}
			}
		},
		{
			"displayName": "Family",
			"name": "family",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "family",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Create"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Create"
					]
				}
			}
		},
		{
			"displayName": "Is Pool",
			"name": "is_pool",
			"type": "boolean",
			"default": true,
			"description": "All IP addresses within this prefix are considered usable",
			"routing": {
				"send": {
					"property": "is_pool",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Create"
					]
				}
			}
		},
		{
			"displayName": "Last Updated",
			"name": "last_updated",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "last_updated",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Prefix",
			"name": "prefix",
			"type": "string",
			"default": "",
			"description": "IPv4 or IPv6 network with mask",
			"routing": {
				"send": {
					"property": "prefix",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Create"
					]
				}
			}
		},
		{
			"displayName": "Role",
			"name": "role",
			"type": "number",
			"default": 0,
			"description": "The primary function of this prefix",
			"routing": {
				"send": {
					"property": "role",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Create"
					]
				}
			}
		},
		{
			"displayName": "Site",
			"name": "site",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "site",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Create"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "container",
			"description": "Operational status of this prefix",
			"options": [
				{
					"name": "Container",
					"value": "container"
				},
				{
					"name": "Active",
					"value": "active"
				},
				{
					"name": "Reserved",
					"value": "reserved"
				},
				{
					"name": "Deprecated",
					"value": "deprecated"
				}
			],
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Create"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Create"
					]
				}
			}
		},
		{
			"displayName": "Tenant",
			"name": "tenant",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "tenant",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Create"
					]
				}
			}
		},
		{
			"displayName": "Vlan",
			"name": "vlan",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "vlan",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Create"
					]
				}
			}
		},
		{
			"displayName": "Vrf",
			"name": "vrf",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "vrf",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Create"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /ipam/prefixes/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Delete"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /ipam/prefixes/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Read"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /ipam/prefixes/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Created",
			"name": "created",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "created",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Custom Fields",
			"name": "custom_fields",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "custom_fields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Family",
			"name": "family",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "family",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Partial Update"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Is Pool",
			"name": "is_pool",
			"type": "boolean",
			"default": true,
			"description": "All IP addresses within this prefix are considered usable",
			"routing": {
				"send": {
					"property": "is_pool",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Last Updated",
			"name": "last_updated",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "last_updated",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Partial Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Prefix",
			"name": "prefix",
			"type": "string",
			"default": "",
			"description": "IPv4 or IPv6 network with mask",
			"routing": {
				"send": {
					"property": "prefix",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Role",
			"name": "role",
			"type": "number",
			"default": 0,
			"description": "The primary function of this prefix",
			"routing": {
				"send": {
					"property": "role",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Site",
			"name": "site",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "site",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "container",
			"description": "Operational status of this prefix",
			"options": [
				{
					"name": "Container",
					"value": "container"
				},
				{
					"name": "Active",
					"value": "active"
				},
				{
					"name": "Reserved",
					"value": "reserved"
				},
				{
					"name": "Deprecated",
					"value": "deprecated"
				}
			],
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Tenant",
			"name": "tenant",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "tenant",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Vlan",
			"name": "vlan",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "vlan",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Vrf",
			"name": "vrf",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "vrf",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /ipam/prefixes/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Update"
					]
				}
			}
		},
		{
			"displayName": "Created",
			"name": "created",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "created",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Update"
					]
				}
			}
		},
		{
			"displayName": "Custom Fields",
			"name": "custom_fields",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "custom_fields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Update"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Update"
					]
				}
			}
		},
		{
			"displayName": "Family",
			"name": "family",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "family",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Update"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Update"
					]
				}
			}
		},
		{
			"displayName": "Is Pool",
			"name": "is_pool",
			"type": "boolean",
			"default": true,
			"description": "All IP addresses within this prefix are considered usable",
			"routing": {
				"send": {
					"property": "is_pool",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Update"
					]
				}
			}
		},
		{
			"displayName": "Last Updated",
			"name": "last_updated",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "last_updated",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Prefix",
			"name": "prefix",
			"type": "string",
			"default": "",
			"description": "IPv4 or IPv6 network with mask",
			"routing": {
				"send": {
					"property": "prefix",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Update"
					]
				}
			}
		},
		{
			"displayName": "Role",
			"name": "role",
			"type": "number",
			"default": 0,
			"description": "The primary function of this prefix",
			"routing": {
				"send": {
					"property": "role",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Update"
					]
				}
			}
		},
		{
			"displayName": "Site",
			"name": "site",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "site",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Update"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "container",
			"description": "Operational status of this prefix",
			"options": [
				{
					"name": "Container",
					"value": "container"
				},
				{
					"name": "Active",
					"value": "active"
				},
				{
					"name": "Reserved",
					"value": "reserved"
				},
				{
					"name": "Deprecated",
					"value": "deprecated"
				}
			],
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Update"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Update"
					]
				}
			}
		},
		{
			"displayName": "Tenant",
			"name": "tenant",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "tenant",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Update"
					]
				}
			}
		},
		{
			"displayName": "Vlan",
			"name": "vlan",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "vlan",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Update"
					]
				}
			}
		},
		{
			"displayName": "Vrf",
			"name": "vrf",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "vrf",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Update"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Update"
					]
				}
			}
		},
		{
			"displayName": "GET /ipam/prefixes/{id}/available-ips/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Available Ips Read"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Available Ips Read"
					]
				}
			}
		},
		{
			"displayName": "POST /ipam/prefixes/{id}/available-ips/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Available Ips Create"
					]
				}
			}
		},
		{
			"displayName": "Address",
			"name": "address",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "address",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Available Ips Create"
					]
				}
			}
		},
		{
			"displayName": "Family",
			"name": "family",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "family",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Available Ips Create"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Available Ips Create"
					]
				}
			}
		},
		{
			"displayName": "GET /ipam/prefixes/{id}/available-prefixes/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Available Prefixes Read"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Available Prefixes Read"
					]
				}
			}
		},
		{
			"displayName": "POST /ipam/prefixes/{id}/available-prefixes/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Available Prefixes Create"
					]
				}
			}
		},
		{
			"displayName": "Created",
			"name": "created",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "created",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Available Prefixes Create"
					]
				}
			}
		},
		{
			"displayName": "Custom Fields",
			"name": "custom_fields",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "custom_fields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Available Prefixes Create"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Available Prefixes Create"
					]
				}
			}
		},
		{
			"displayName": "Family",
			"name": "family",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "family",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Available Prefixes Create"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Available Prefixes Create"
					]
				}
			}
		},
		{
			"displayName": "Is Pool",
			"name": "is_pool",
			"type": "boolean",
			"default": true,
			"description": "All IP addresses within this prefix are considered usable",
			"routing": {
				"send": {
					"property": "is_pool",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Available Prefixes Create"
					]
				}
			}
		},
		{
			"displayName": "Last Updated",
			"name": "last_updated",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "last_updated",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Available Prefixes Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Prefix",
			"name": "prefix",
			"type": "string",
			"default": "",
			"description": "IPv4 or IPv6 network with mask",
			"routing": {
				"send": {
					"property": "prefix",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Available Prefixes Create"
					]
				}
			}
		},
		{
			"displayName": "Role",
			"name": "role",
			"type": "number",
			"default": 0,
			"description": "The primary function of this prefix",
			"routing": {
				"send": {
					"property": "role",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Available Prefixes Create"
					]
				}
			}
		},
		{
			"displayName": "Site",
			"name": "site",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "site",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Available Prefixes Create"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "container",
			"description": "Operational status of this prefix",
			"options": [
				{
					"name": "Container",
					"value": "container"
				},
				{
					"name": "Active",
					"value": "active"
				},
				{
					"name": "Reserved",
					"value": "reserved"
				},
				{
					"name": "Deprecated",
					"value": "deprecated"
				}
			],
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Available Prefixes Create"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Available Prefixes Create"
					]
				}
			}
		},
		{
			"displayName": "Tenant",
			"name": "tenant",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "tenant",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Available Prefixes Create"
					]
				}
			}
		},
		{
			"displayName": "Vlan",
			"name": "vlan",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "vlan",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Available Prefixes Create"
					]
				}
			}
		},
		{
			"displayName": "Vrf",
			"name": "vrf",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "vrf",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Available Prefixes Create"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Prefixes Available Prefixes Create"
					]
				}
			}
		},
		{
			"displayName": "GET /ipam/rirs/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "Slug",
			"name": "slug",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "slug",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "Is Private",
			"name": "is_private",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "is_private",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "description",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "Q",
			"name": "q",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "q",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "ID N",
			"name": "id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "ID Lte",
			"name": "id__lte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__lte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "ID Lt",
			"name": "id__lt",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__lt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "ID Gte",
			"name": "id__gte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__gte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "ID Gt",
			"name": "id__gt",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__gt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "Name N",
			"name": "name__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "Name Ic",
			"name": "name__ic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__ic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "Name Nic",
			"name": "name__nic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__nic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "Name Iew",
			"name": "name__iew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__iew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "Name Niew",
			"name": "name__niew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__niew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "Name Isw",
			"name": "name__isw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__isw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "Name Nisw",
			"name": "name__nisw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__nisw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "Name Ie",
			"name": "name__ie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__ie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "Name Nie",
			"name": "name__nie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__nie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "Slug N",
			"name": "slug__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "slug__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "Slug Ic",
			"name": "slug__ic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "slug__ic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "Slug Nic",
			"name": "slug__nic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "slug__nic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "Slug Iew",
			"name": "slug__iew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "slug__iew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "Slug Niew",
			"name": "slug__niew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "slug__niew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "Slug Isw",
			"name": "slug__isw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "slug__isw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "Slug Nisw",
			"name": "slug__nisw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "slug__nisw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "Slug Ie",
			"name": "slug__ie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "slug__ie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "Slug Nie",
			"name": "slug__nie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "slug__nie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "Description N",
			"name": "description__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "description__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "Description Ic",
			"name": "description__ic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "description__ic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "Description Nic",
			"name": "description__nic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "description__nic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "Description Iew",
			"name": "description__iew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "description__iew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "Description Niew",
			"name": "description__niew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "description__niew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "Description Isw",
			"name": "description__isw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "description__isw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "Description Nisw",
			"name": "description__nisw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "description__nisw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "Description Ie",
			"name": "description__ie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "description__ie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "Description Nie",
			"name": "description__nie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "description__nie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "Number of results to return per page.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "Offset",
			"name": "offset",
			"description": "The initial index from which to return the results.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "offset",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs List"
					]
				}
			}
		},
		{
			"displayName": "POST /ipam/rirs/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs Create"
					]
				}
			}
		},
		{
			"displayName": "Aggregate Count",
			"name": "aggregate_count",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "aggregate_count",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs Create"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs Create"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs Create"
					]
				}
			}
		},
		{
			"displayName": "Is Private",
			"name": "is_private",
			"type": "boolean",
			"default": true,
			"description": "IP space managed by this RIR is considered private",
			"routing": {
				"send": {
					"property": "is_private",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Slug",
			"name": "slug",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "slug",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs Create"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /ipam/rirs/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs Delete"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /ipam/rirs/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs Read"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /ipam/rirs/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Aggregate Count",
			"name": "aggregate_count",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "aggregate_count",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs Partial Update"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Is Private",
			"name": "is_private",
			"type": "boolean",
			"default": true,
			"description": "IP space managed by this RIR is considered private",
			"routing": {
				"send": {
					"property": "is_private",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs Partial Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs Partial Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Slug",
			"name": "slug",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "slug",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /ipam/rirs/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs Update"
					]
				}
			}
		},
		{
			"displayName": "Aggregate Count",
			"name": "aggregate_count",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "aggregate_count",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs Update"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs Update"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs Update"
					]
				}
			}
		},
		{
			"displayName": "Is Private",
			"name": "is_private",
			"type": "boolean",
			"default": true,
			"description": "IP space managed by this RIR is considered private",
			"routing": {
				"send": {
					"property": "is_private",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Slug",
			"name": "slug",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "slug",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs Update"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Rirs Update"
					]
				}
			}
		},
		{
			"displayName": "GET /ipam/roles/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles List"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles List"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles List"
					]
				}
			}
		},
		{
			"displayName": "Slug",
			"name": "slug",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "slug",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles List"
					]
				}
			}
		},
		{
			"displayName": "Q",
			"name": "q",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "q",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles List"
					]
				}
			}
		},
		{
			"displayName": "ID N",
			"name": "id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles List"
					]
				}
			}
		},
		{
			"displayName": "ID Lte",
			"name": "id__lte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__lte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles List"
					]
				}
			}
		},
		{
			"displayName": "ID Lt",
			"name": "id__lt",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__lt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles List"
					]
				}
			}
		},
		{
			"displayName": "ID Gte",
			"name": "id__gte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__gte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles List"
					]
				}
			}
		},
		{
			"displayName": "ID Gt",
			"name": "id__gt",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__gt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles List"
					]
				}
			}
		},
		{
			"displayName": "Name N",
			"name": "name__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles List"
					]
				}
			}
		},
		{
			"displayName": "Name Ic",
			"name": "name__ic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__ic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles List"
					]
				}
			}
		},
		{
			"displayName": "Name Nic",
			"name": "name__nic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__nic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles List"
					]
				}
			}
		},
		{
			"displayName": "Name Iew",
			"name": "name__iew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__iew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles List"
					]
				}
			}
		},
		{
			"displayName": "Name Niew",
			"name": "name__niew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__niew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles List"
					]
				}
			}
		},
		{
			"displayName": "Name Isw",
			"name": "name__isw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__isw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles List"
					]
				}
			}
		},
		{
			"displayName": "Name Nisw",
			"name": "name__nisw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__nisw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles List"
					]
				}
			}
		},
		{
			"displayName": "Name Ie",
			"name": "name__ie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__ie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles List"
					]
				}
			}
		},
		{
			"displayName": "Name Nie",
			"name": "name__nie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__nie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles List"
					]
				}
			}
		},
		{
			"displayName": "Slug N",
			"name": "slug__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "slug__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles List"
					]
				}
			}
		},
		{
			"displayName": "Slug Ic",
			"name": "slug__ic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "slug__ic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles List"
					]
				}
			}
		},
		{
			"displayName": "Slug Nic",
			"name": "slug__nic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "slug__nic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles List"
					]
				}
			}
		},
		{
			"displayName": "Slug Iew",
			"name": "slug__iew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "slug__iew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles List"
					]
				}
			}
		},
		{
			"displayName": "Slug Niew",
			"name": "slug__niew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "slug__niew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles List"
					]
				}
			}
		},
		{
			"displayName": "Slug Isw",
			"name": "slug__isw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "slug__isw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles List"
					]
				}
			}
		},
		{
			"displayName": "Slug Nisw",
			"name": "slug__nisw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "slug__nisw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles List"
					]
				}
			}
		},
		{
			"displayName": "Slug Ie",
			"name": "slug__ie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "slug__ie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles List"
					]
				}
			}
		},
		{
			"displayName": "Slug Nie",
			"name": "slug__nie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "slug__nie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles List"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "Number of results to return per page.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles List"
					]
				}
			}
		},
		{
			"displayName": "Offset",
			"name": "offset",
			"description": "The initial index from which to return the results.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "offset",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles List"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles List"
					]
				}
			}
		},
		{
			"displayName": "POST /ipam/roles/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles Create"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles Create"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles Create"
					]
				}
			}
		},
		{
			"displayName": "Prefix Count",
			"name": "prefix_count",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "prefix_count",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Slug",
			"name": "slug",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "slug",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles Create"
					]
				}
			}
		},
		{
			"displayName": "Vlan Count",
			"name": "vlan_count",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "vlan_count",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles Create"
					]
				}
			}
		},
		{
			"displayName": "Weight",
			"name": "weight",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "weight",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles Create"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /ipam/roles/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles Delete"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /ipam/roles/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles Read"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /ipam/roles/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles Partial Update"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles Partial Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Prefix Count",
			"name": "prefix_count",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "prefix_count",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles Partial Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Slug",
			"name": "slug",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "slug",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Vlan Count",
			"name": "vlan_count",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "vlan_count",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Weight",
			"name": "weight",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "weight",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /ipam/roles/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles Update"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles Update"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles Update"
					]
				}
			}
		},
		{
			"displayName": "Prefix Count",
			"name": "prefix_count",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "prefix_count",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Slug",
			"name": "slug",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "slug",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles Update"
					]
				}
			}
		},
		{
			"displayName": "Vlan Count",
			"name": "vlan_count",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "vlan_count",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles Update"
					]
				}
			}
		},
		{
			"displayName": "Weight",
			"name": "weight",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "weight",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles Update"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Roles Update"
					]
				}
			}
		},
		{
			"displayName": "GET /ipam/services/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Protocol",
			"name": "protocol",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "protocol",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Port",
			"name": "port",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "port",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Created",
			"name": "created",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "created",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Created Gte",
			"name": "created__gte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "created__gte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Created Lte",
			"name": "created__lte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "created__lte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Last Updated",
			"name": "last_updated",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_updated",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Last Updated Gte",
			"name": "last_updated__gte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_updated__gte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Last Updated Lte",
			"name": "last_updated__lte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_updated__lte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Q",
			"name": "q",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "q",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Device ID",
			"name": "device_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "device_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Device",
			"name": "device",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "device",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Virtual Machine ID",
			"name": "virtual_machine_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "virtual_machine_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Virtual Machine",
			"name": "virtual_machine",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "virtual_machine",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Tag",
			"name": "tag",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tag",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "ID N",
			"name": "id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "ID Lte",
			"name": "id__lte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__lte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "ID Lt",
			"name": "id__lt",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__lt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "ID Gte",
			"name": "id__gte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__gte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "ID Gt",
			"name": "id__gt",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__gt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Name N",
			"name": "name__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Name Ic",
			"name": "name__ic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__ic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Name Nic",
			"name": "name__nic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__nic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Name Iew",
			"name": "name__iew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__iew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Name Niew",
			"name": "name__niew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__niew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Name Isw",
			"name": "name__isw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__isw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Name Nisw",
			"name": "name__nisw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__nisw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Name Ie",
			"name": "name__ie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__ie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Name Nie",
			"name": "name__nie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__nie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Protocol N",
			"name": "protocol__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "protocol__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Port N",
			"name": "port__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "port__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Port Lte",
			"name": "port__lte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "port__lte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Port Lt",
			"name": "port__lt",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "port__lt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Port Gte",
			"name": "port__gte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "port__gte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Port Gt",
			"name": "port__gt",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "port__gt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Device ID N",
			"name": "device_id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "device_id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Device N",
			"name": "device__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "device__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Virtual Machine ID N",
			"name": "virtual_machine_id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "virtual_machine_id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Virtual Machine N",
			"name": "virtual_machine__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "virtual_machine__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Tag N",
			"name": "tag__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tag__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "Number of results to return per page.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Offset",
			"name": "offset",
			"description": "The initial index from which to return the results.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "offset",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services List"
					]
				}
			}
		},
		{
			"displayName": "POST /ipam/services/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Create"
					]
				}
			}
		},
		{
			"displayName": "Created",
			"name": "created",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "created",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Create"
					]
				}
			}
		},
		{
			"displayName": "Custom Fields",
			"name": "custom_fields",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "custom_fields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Create"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Create"
					]
				}
			}
		},
		{
			"displayName": "Device",
			"name": "device",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "device",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Create"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Create"
					]
				}
			}
		},
		{
			"displayName": "Ipaddresses",
			"name": "ipaddresses",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "ipaddresses",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Create"
					]
				}
			}
		},
		{
			"displayName": "Last Updated",
			"name": "last_updated",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "last_updated",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Port",
			"name": "port",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "port",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Protocol",
			"name": "protocol",
			"type": "options",
			"default": "tcp",
			"options": [
				{
					"name": "Tcp",
					"value": "tcp"
				},
				{
					"name": "Udp",
					"value": "udp"
				}
			],
			"routing": {
				"send": {
					"property": "protocol",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Create"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Create"
					]
				}
			}
		},
		{
			"displayName": "Virtual Machine",
			"name": "virtual_machine",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "virtual_machine",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Create"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /ipam/services/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Delete"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /ipam/services/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Read"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /ipam/services/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Created",
			"name": "created",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "created",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Custom Fields",
			"name": "custom_fields",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "custom_fields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Device",
			"name": "device",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "device",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Partial Update"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Ipaddresses",
			"name": "ipaddresses",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "ipaddresses",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Last Updated",
			"name": "last_updated",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "last_updated",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Partial Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Partial Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Port",
			"name": "port",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "port",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Partial Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Protocol",
			"name": "protocol",
			"type": "options",
			"default": "tcp",
			"options": [
				{
					"name": "Tcp",
					"value": "tcp"
				},
				{
					"name": "Udp",
					"value": "udp"
				}
			],
			"routing": {
				"send": {
					"property": "protocol",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Virtual Machine",
			"name": "virtual_machine",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "virtual_machine",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /ipam/services/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Update"
					]
				}
			}
		},
		{
			"displayName": "Created",
			"name": "created",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "created",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Update"
					]
				}
			}
		},
		{
			"displayName": "Custom Fields",
			"name": "custom_fields",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "custom_fields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Update"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Update"
					]
				}
			}
		},
		{
			"displayName": "Device",
			"name": "device",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "device",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Update"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Update"
					]
				}
			}
		},
		{
			"displayName": "Ipaddresses",
			"name": "ipaddresses",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "ipaddresses",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Update"
					]
				}
			}
		},
		{
			"displayName": "Last Updated",
			"name": "last_updated",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "last_updated",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Port",
			"name": "port",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "port",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Protocol",
			"name": "protocol",
			"type": "options",
			"default": "tcp",
			"options": [
				{
					"name": "Tcp",
					"value": "tcp"
				},
				{
					"name": "Udp",
					"value": "udp"
				}
			],
			"routing": {
				"send": {
					"property": "protocol",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Update"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Update"
					]
				}
			}
		},
		{
			"displayName": "Virtual Machine",
			"name": "virtual_machine",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "virtual_machine",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Update"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Services Update"
					]
				}
			}
		},
		{
			"displayName": "GET /ipam/vlan-groups/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Slug",
			"name": "slug",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "slug",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "description",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Q",
			"name": "q",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "q",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Region ID",
			"name": "region_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "region_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Region",
			"name": "region",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "region",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Site ID",
			"name": "site_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "site_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Site",
			"name": "site",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "site",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "ID N",
			"name": "id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "ID Lte",
			"name": "id__lte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__lte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "ID Lt",
			"name": "id__lt",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__lt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "ID Gte",
			"name": "id__gte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__gte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "ID Gt",
			"name": "id__gt",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__gt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Name N",
			"name": "name__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Name Ic",
			"name": "name__ic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__ic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Name Nic",
			"name": "name__nic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__nic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Name Iew",
			"name": "name__iew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__iew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Name Niew",
			"name": "name__niew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__niew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Name Isw",
			"name": "name__isw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__isw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Name Nisw",
			"name": "name__nisw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__nisw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Name Ie",
			"name": "name__ie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__ie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Name Nie",
			"name": "name__nie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__nie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Slug N",
			"name": "slug__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "slug__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Slug Ic",
			"name": "slug__ic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "slug__ic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Slug Nic",
			"name": "slug__nic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "slug__nic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Slug Iew",
			"name": "slug__iew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "slug__iew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Slug Niew",
			"name": "slug__niew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "slug__niew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Slug Isw",
			"name": "slug__isw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "slug__isw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Slug Nisw",
			"name": "slug__nisw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "slug__nisw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Slug Ie",
			"name": "slug__ie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "slug__ie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Slug Nie",
			"name": "slug__nie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "slug__nie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Description N",
			"name": "description__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "description__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Description Ic",
			"name": "description__ic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "description__ic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Description Nic",
			"name": "description__nic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "description__nic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Description Iew",
			"name": "description__iew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "description__iew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Description Niew",
			"name": "description__niew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "description__niew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Description Isw",
			"name": "description__isw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "description__isw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Description Nisw",
			"name": "description__nisw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "description__nisw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Description Ie",
			"name": "description__ie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "description__ie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Description Nie",
			"name": "description__nie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "description__nie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Region ID N",
			"name": "region_id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "region_id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Region N",
			"name": "region__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "region__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Site ID N",
			"name": "site_id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "site_id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Site N",
			"name": "site__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "site__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "Number of results to return per page.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Offset",
			"name": "offset",
			"description": "The initial index from which to return the results.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "offset",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups List"
					]
				}
			}
		},
		{
			"displayName": "POST /ipam/vlan-groups/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups Create"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups Create"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups Create"
					]
				}
			}
		},
		{
			"displayName": "Site",
			"name": "site",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "site",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Slug",
			"name": "slug",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "slug",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups Create"
					]
				}
			}
		},
		{
			"displayName": "Vlan Count",
			"name": "vlan_count",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "vlan_count",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups Create"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /ipam/vlan-groups/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups Delete"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /ipam/vlan-groups/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups Read"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /ipam/vlan-groups/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups Partial Update"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups Partial Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Site",
			"name": "site",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "site",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups Partial Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Slug",
			"name": "slug",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "slug",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Vlan Count",
			"name": "vlan_count",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "vlan_count",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /ipam/vlan-groups/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups Update"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups Update"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups Update"
					]
				}
			}
		},
		{
			"displayName": "Site",
			"name": "site",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "site",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Slug",
			"name": "slug",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "slug",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups Update"
					]
				}
			}
		},
		{
			"displayName": "Vlan Count",
			"name": "vlan_count",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "vlan_count",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups Update"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlan Groups Update"
					]
				}
			}
		},
		{
			"displayName": "GET /ipam/vlans/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Vid",
			"name": "vid",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "vid",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Tenant Group ID",
			"name": "tenant_group_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tenant_group_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Tenant Group",
			"name": "tenant_group",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tenant_group",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Tenant ID",
			"name": "tenant_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tenant_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Tenant",
			"name": "tenant",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tenant",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Created",
			"name": "created",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "created",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Created Gte",
			"name": "created__gte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "created__gte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Created Lte",
			"name": "created__lte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "created__lte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Last Updated",
			"name": "last_updated",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_updated",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Last Updated Gte",
			"name": "last_updated__gte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_updated__gte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Last Updated Lte",
			"name": "last_updated__lte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_updated__lte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Q",
			"name": "q",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "q",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Region ID",
			"name": "region_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "region_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Region",
			"name": "region",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "region",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Site ID",
			"name": "site_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "site_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Site",
			"name": "site",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "site",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "group_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "group_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Group",
			"name": "group",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "group",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Role ID",
			"name": "role_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "role_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Role",
			"name": "role",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "role",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Tag",
			"name": "tag",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tag",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "ID N",
			"name": "id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "ID Lte",
			"name": "id__lte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__lte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "ID Lt",
			"name": "id__lt",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__lt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "ID Gte",
			"name": "id__gte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__gte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "ID Gt",
			"name": "id__gt",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__gt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Vid N",
			"name": "vid__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "vid__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Vid Lte",
			"name": "vid__lte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "vid__lte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Vid Lt",
			"name": "vid__lt",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "vid__lt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Vid Gte",
			"name": "vid__gte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "vid__gte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Vid Gt",
			"name": "vid__gt",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "vid__gt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Name N",
			"name": "name__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Name Ic",
			"name": "name__ic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__ic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Name Nic",
			"name": "name__nic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__nic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Name Iew",
			"name": "name__iew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__iew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Name Niew",
			"name": "name__niew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__niew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Name Isw",
			"name": "name__isw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__isw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Name Nisw",
			"name": "name__nisw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__nisw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Name Ie",
			"name": "name__ie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__ie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Name Nie",
			"name": "name__nie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__nie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Tenant Group ID N",
			"name": "tenant_group_id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tenant_group_id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Tenant Group N",
			"name": "tenant_group__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tenant_group__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Tenant ID N",
			"name": "tenant_id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tenant_id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Tenant N",
			"name": "tenant__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tenant__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Region ID N",
			"name": "region_id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "region_id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Region N",
			"name": "region__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "region__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Site ID N",
			"name": "site_id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "site_id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Site N",
			"name": "site__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "site__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Group ID N",
			"name": "group_id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "group_id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Group N",
			"name": "group__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "group__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Role ID N",
			"name": "role_id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "role_id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Role N",
			"name": "role__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "role__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Status N",
			"name": "status__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "status__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Tag N",
			"name": "tag__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tag__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "Number of results to return per page.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Offset",
			"name": "offset",
			"description": "The initial index from which to return the results.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "offset",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans List"
					]
				}
			}
		},
		{
			"displayName": "POST /ipam/vlans/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Create"
					]
				}
			}
		},
		{
			"displayName": "Created",
			"name": "created",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "created",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Create"
					]
				}
			}
		},
		{
			"displayName": "Custom Fields",
			"name": "custom_fields",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "custom_fields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Create"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Create"
					]
				}
			}
		},
		{
			"displayName": "Display Name",
			"name": "display_name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "display_name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Create"
					]
				}
			}
		},
		{
			"displayName": "Group",
			"name": "group",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "group",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Create"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Create"
					]
				}
			}
		},
		{
			"displayName": "Last Updated",
			"name": "last_updated",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "last_updated",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Create"
					]
				}
			}
		},
		{
			"displayName": "Prefix Count",
			"name": "prefix_count",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "prefix_count",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Create"
					]
				}
			}
		},
		{
			"displayName": "Role",
			"name": "role",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "role",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Create"
					]
				}
			}
		},
		{
			"displayName": "Site",
			"name": "site",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "site",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Create"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "active",
			"options": [
				{
					"name": "Active",
					"value": "active"
				},
				{
					"name": "Reserved",
					"value": "reserved"
				},
				{
					"name": "Deprecated",
					"value": "deprecated"
				}
			],
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Create"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Create"
					]
				}
			}
		},
		{
			"displayName": "Tenant",
			"name": "tenant",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "tenant",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Vid",
			"name": "vid",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "vid",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Create"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /ipam/vlans/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Delete"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /ipam/vlans/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Read"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /ipam/vlans/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Created",
			"name": "created",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "created",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Custom Fields",
			"name": "custom_fields",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "custom_fields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Display Name",
			"name": "display_name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "display_name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Group",
			"name": "group",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "group",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Partial Update"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Last Updated",
			"name": "last_updated",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "last_updated",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Partial Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Prefix Count",
			"name": "prefix_count",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "prefix_count",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Role",
			"name": "role",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "role",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Site",
			"name": "site",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "site",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "active",
			"options": [
				{
					"name": "Active",
					"value": "active"
				},
				{
					"name": "Reserved",
					"value": "reserved"
				},
				{
					"name": "Deprecated",
					"value": "deprecated"
				}
			],
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Tenant",
			"name": "tenant",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "tenant",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Partial Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Vid",
			"name": "vid",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "vid",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /ipam/vlans/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Update"
					]
				}
			}
		},
		{
			"displayName": "Created",
			"name": "created",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "created",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Update"
					]
				}
			}
		},
		{
			"displayName": "Custom Fields",
			"name": "custom_fields",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "custom_fields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Update"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Update"
					]
				}
			}
		},
		{
			"displayName": "Display Name",
			"name": "display_name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "display_name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Update"
					]
				}
			}
		},
		{
			"displayName": "Group",
			"name": "group",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "group",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Update"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Update"
					]
				}
			}
		},
		{
			"displayName": "Last Updated",
			"name": "last_updated",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "last_updated",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Update"
					]
				}
			}
		},
		{
			"displayName": "Prefix Count",
			"name": "prefix_count",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "prefix_count",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Update"
					]
				}
			}
		},
		{
			"displayName": "Role",
			"name": "role",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "role",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Update"
					]
				}
			}
		},
		{
			"displayName": "Site",
			"name": "site",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "site",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Update"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "active",
			"options": [
				{
					"name": "Active",
					"value": "active"
				},
				{
					"name": "Reserved",
					"value": "reserved"
				},
				{
					"name": "Deprecated",
					"value": "deprecated"
				}
			],
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Update"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Update"
					]
				}
			}
		},
		{
			"displayName": "Tenant",
			"name": "tenant",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "tenant",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Vid",
			"name": "vid",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "vid",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Update"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vlans Update"
					]
				}
			}
		},
		{
			"displayName": "GET /ipam/vrfs/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Rd",
			"name": "rd",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "rd",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Enforce Unique",
			"name": "enforce_unique",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "enforce_unique",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Tenant Group ID",
			"name": "tenant_group_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tenant_group_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Tenant Group",
			"name": "tenant_group",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tenant_group",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Tenant ID",
			"name": "tenant_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tenant_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Tenant",
			"name": "tenant",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tenant",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Created",
			"name": "created",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "created",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Created Gte",
			"name": "created__gte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "created__gte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Created Lte",
			"name": "created__lte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "created__lte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Last Updated",
			"name": "last_updated",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_updated",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Last Updated Gte",
			"name": "last_updated__gte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_updated__gte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Last Updated Lte",
			"name": "last_updated__lte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_updated__lte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Q",
			"name": "q",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "q",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Tag",
			"name": "tag",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tag",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "ID N",
			"name": "id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "ID Lte",
			"name": "id__lte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__lte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "ID Lt",
			"name": "id__lt",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__lt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "ID Gte",
			"name": "id__gte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__gte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "ID Gt",
			"name": "id__gt",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id__gt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Name N",
			"name": "name__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Name Ic",
			"name": "name__ic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__ic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Name Nic",
			"name": "name__nic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__nic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Name Iew",
			"name": "name__iew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__iew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Name Niew",
			"name": "name__niew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__niew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Name Isw",
			"name": "name__isw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__isw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Name Nisw",
			"name": "name__nisw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__nisw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Name Ie",
			"name": "name__ie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__ie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Name Nie",
			"name": "name__nie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name__nie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Rd N",
			"name": "rd__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "rd__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Rd Ic",
			"name": "rd__ic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "rd__ic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Rd Nic",
			"name": "rd__nic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "rd__nic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Rd Iew",
			"name": "rd__iew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "rd__iew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Rd Niew",
			"name": "rd__niew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "rd__niew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Rd Isw",
			"name": "rd__isw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "rd__isw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Rd Nisw",
			"name": "rd__nisw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "rd__nisw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Rd Ie",
			"name": "rd__ie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "rd__ie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Rd Nie",
			"name": "rd__nie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "rd__nie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Tenant Group ID N",
			"name": "tenant_group_id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tenant_group_id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Tenant Group N",
			"name": "tenant_group__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tenant_group__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Tenant ID N",
			"name": "tenant_id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tenant_id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Tenant N",
			"name": "tenant__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tenant__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Tag N",
			"name": "tag__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tag__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "Number of results to return per page.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Offset",
			"name": "offset",
			"description": "The initial index from which to return the results.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "offset",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs List"
					]
				}
			}
		},
		{
			"displayName": "POST /ipam/vrfs/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Create"
					]
				}
			}
		},
		{
			"displayName": "Created",
			"name": "created",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "created",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Create"
					]
				}
			}
		},
		{
			"displayName": "Custom Fields",
			"name": "custom_fields",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "custom_fields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Create"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Create"
					]
				}
			}
		},
		{
			"displayName": "Display Name",
			"name": "display_name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "display_name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Create"
					]
				}
			}
		},
		{
			"displayName": "Enforce Unique",
			"name": "enforce_unique",
			"type": "boolean",
			"default": true,
			"description": "Prevent duplicate prefixes/IP addresses within this VRF",
			"routing": {
				"send": {
					"property": "enforce_unique",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Create"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Create"
					]
				}
			}
		},
		{
			"displayName": "Ipaddress Count",
			"name": "ipaddress_count",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "ipaddress_count",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Create"
					]
				}
			}
		},
		{
			"displayName": "Last Updated",
			"name": "last_updated",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "last_updated",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Create"
					]
				}
			}
		},
		{
			"displayName": "Prefix Count",
			"name": "prefix_count",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "prefix_count",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Create"
					]
				}
			}
		},
		{
			"displayName": "Rd",
			"name": "rd",
			"type": "string",
			"default": "",
			"description": "Unique route distinguisher (as defined in RFC 4364)",
			"routing": {
				"send": {
					"property": "rd",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Create"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Create"
					]
				}
			}
		},
		{
			"displayName": "Tenant",
			"name": "tenant",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "tenant",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Create"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /ipam/vrfs/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Delete"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /ipam/vrfs/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Read"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /ipam/vrfs/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Created",
			"name": "created",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "created",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Custom Fields",
			"name": "custom_fields",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "custom_fields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Display Name",
			"name": "display_name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "display_name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Enforce Unique",
			"name": "enforce_unique",
			"type": "boolean",
			"default": true,
			"description": "Prevent duplicate prefixes/IP addresses within this VRF",
			"routing": {
				"send": {
					"property": "enforce_unique",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Partial Update"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Ipaddress Count",
			"name": "ipaddress_count",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "ipaddress_count",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Last Updated",
			"name": "last_updated",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "last_updated",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Partial Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Prefix Count",
			"name": "prefix_count",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "prefix_count",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Rd",
			"name": "rd",
			"type": "string",
			"default": "",
			"description": "Unique route distinguisher (as defined in RFC 4364)",
			"routing": {
				"send": {
					"property": "rd",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Tenant",
			"name": "tenant",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "tenant",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /ipam/vrfs/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Update"
					]
				}
			}
		},
		{
			"displayName": "Created",
			"name": "created",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "created",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Update"
					]
				}
			}
		},
		{
			"displayName": "Custom Fields",
			"name": "custom_fields",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "custom_fields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Update"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Update"
					]
				}
			}
		},
		{
			"displayName": "Display Name",
			"name": "display_name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "display_name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Update"
					]
				}
			}
		},
		{
			"displayName": "Enforce Unique",
			"name": "enforce_unique",
			"type": "boolean",
			"default": true,
			"description": "Prevent duplicate prefixes/IP addresses within this VRF",
			"routing": {
				"send": {
					"property": "enforce_unique",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Update"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Update"
					]
				}
			}
		},
		{
			"displayName": "Ipaddress Count",
			"name": "ipaddress_count",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "ipaddress_count",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Update"
					]
				}
			}
		},
		{
			"displayName": "Last Updated",
			"name": "last_updated",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "last_updated",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Update"
					]
				}
			}
		},
		{
			"displayName": "Prefix Count",
			"name": "prefix_count",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "prefix_count",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Update"
					]
				}
			}
		},
		{
			"displayName": "Rd",
			"name": "rd",
			"type": "string",
			"default": "",
			"description": "Unique route distinguisher (as defined in RFC 4364)",
			"routing": {
				"send": {
					"property": "rd",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Update"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Update"
					]
				}
			}
		},
		{
			"displayName": "Tenant",
			"name": "tenant",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "tenant",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Update"
					]
				}
			}
		},
		{
			"displayName": "Bearer API Key",
			"name": "security_bearer",
			"type": "string",
			"default": "",
			"description": "API key for Bearer (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ipam"
					],
					"operation": [
						"Ipam Vrfs Update"
					]
				}
			}
		},
];
