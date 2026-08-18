import type { INodeProperties } from 'n8n-workflow';

export const virtualizationDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					]
				}
			},
			"options": [
				{
					"name": "Virtualization Cluster Groups List",
					"value": "Virtualization Cluster Groups List",
					"action": "Virtualization Cluster Groups List",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/virtualization/cluster-groups/"
						}
					}
				},
				{
					"name": "Virtualization Cluster Groups Create",
					"value": "Virtualization Cluster Groups Create",
					"action": "Virtualization Cluster Groups Create",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/virtualization/cluster-groups/"
						}
					}
				},
				{
					"name": "Virtualization Cluster Groups Delete",
					"value": "Virtualization Cluster Groups Delete",
					"action": "Virtualization Cluster Groups Delete",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/virtualization/cluster-groups/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Virtualization Cluster Groups Read",
					"value": "Virtualization Cluster Groups Read",
					"action": "Virtualization Cluster Groups Read",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/virtualization/cluster-groups/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Virtualization Cluster Groups Partial Update",
					"value": "Virtualization Cluster Groups Partial Update",
					"action": "Virtualization Cluster Groups Partial Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/virtualization/cluster-groups/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Virtualization Cluster Groups Update",
					"value": "Virtualization Cluster Groups Update",
					"action": "Virtualization Cluster Groups Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/virtualization/cluster-groups/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Virtualization Cluster Types List",
					"value": "Virtualization Cluster Types List",
					"action": "Virtualization Cluster Types List",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/virtualization/cluster-types/"
						}
					}
				},
				{
					"name": "Virtualization Cluster Types Create",
					"value": "Virtualization Cluster Types Create",
					"action": "Virtualization Cluster Types Create",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/virtualization/cluster-types/"
						}
					}
				},
				{
					"name": "Virtualization Cluster Types Delete",
					"value": "Virtualization Cluster Types Delete",
					"action": "Virtualization Cluster Types Delete",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/virtualization/cluster-types/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Virtualization Cluster Types Read",
					"value": "Virtualization Cluster Types Read",
					"action": "Virtualization Cluster Types Read",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/virtualization/cluster-types/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Virtualization Cluster Types Partial Update",
					"value": "Virtualization Cluster Types Partial Update",
					"action": "Virtualization Cluster Types Partial Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/virtualization/cluster-types/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Virtualization Cluster Types Update",
					"value": "Virtualization Cluster Types Update",
					"action": "Virtualization Cluster Types Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/virtualization/cluster-types/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Virtualization Clusters List",
					"value": "Virtualization Clusters List",
					"action": "Virtualization Clusters List",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/virtualization/clusters/"
						}
					}
				},
				{
					"name": "Virtualization Clusters Create",
					"value": "Virtualization Clusters Create",
					"action": "Virtualization Clusters Create",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/virtualization/clusters/"
						}
					}
				},
				{
					"name": "Virtualization Clusters Delete",
					"value": "Virtualization Clusters Delete",
					"action": "Virtualization Clusters Delete",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/virtualization/clusters/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Virtualization Clusters Read",
					"value": "Virtualization Clusters Read",
					"action": "Virtualization Clusters Read",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/virtualization/clusters/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Virtualization Clusters Partial Update",
					"value": "Virtualization Clusters Partial Update",
					"action": "Virtualization Clusters Partial Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/virtualization/clusters/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Virtualization Clusters Update",
					"value": "Virtualization Clusters Update",
					"action": "Virtualization Clusters Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/virtualization/clusters/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Virtualization Interfaces List",
					"value": "Virtualization Interfaces List",
					"action": "Virtualization Interfaces List",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/virtualization/interfaces/"
						}
					}
				},
				{
					"name": "Virtualization Interfaces Create",
					"value": "Virtualization Interfaces Create",
					"action": "Virtualization Interfaces Create",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/virtualization/interfaces/"
						}
					}
				},
				{
					"name": "Virtualization Interfaces Delete",
					"value": "Virtualization Interfaces Delete",
					"action": "Virtualization Interfaces Delete",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/virtualization/interfaces/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Virtualization Interfaces Read",
					"value": "Virtualization Interfaces Read",
					"action": "Virtualization Interfaces Read",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/virtualization/interfaces/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Virtualization Interfaces Partial Update",
					"value": "Virtualization Interfaces Partial Update",
					"action": "Virtualization Interfaces Partial Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/virtualization/interfaces/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Virtualization Interfaces Update",
					"value": "Virtualization Interfaces Update",
					"action": "Virtualization Interfaces Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/virtualization/interfaces/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Virtualization Virtual Machines List",
					"value": "Virtualization Virtual Machines List",
					"action": "Virtualization Virtual Machines List",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/virtualization/virtual-machines/"
						}
					}
				},
				{
					"name": "Virtualization Virtual Machines Create",
					"value": "Virtualization Virtual Machines Create",
					"action": "Virtualization Virtual Machines Create",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/virtualization/virtual-machines/"
						}
					}
				},
				{
					"name": "Virtualization Virtual Machines Delete",
					"value": "Virtualization Virtual Machines Delete",
					"action": "Virtualization Virtual Machines Delete",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/virtualization/virtual-machines/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Virtualization Virtual Machines Read",
					"value": "Virtualization Virtual Machines Read",
					"action": "Virtualization Virtual Machines Read",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/virtualization/virtual-machines/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Virtualization Virtual Machines Partial Update",
					"value": "Virtualization Virtual Machines Partial Update",
					"action": "Virtualization Virtual Machines Partial Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/virtualization/virtual-machines/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Virtualization Virtual Machines Update",
					"value": "Virtualization Virtual Machines Update",
					"action": "Virtualization Virtual Machines Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/virtualization/virtual-machines/{{$parameter[\"id\"]}}/"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /virtualization/cluster-groups/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups List"
					]
				}
			}
		},
		{
			"displayName": "POST /virtualization/cluster-groups/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups Create"
					]
				}
			}
		},
		{
			"displayName": "Cluster Count",
			"name": "cluster_count",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "cluster_count",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups Create"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups Create"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups Create"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups Create"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups Create"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /virtualization/cluster-groups/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups Delete"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /virtualization/cluster-groups/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups Read"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /virtualization/cluster-groups/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Cluster Count",
			"name": "cluster_count",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "cluster_count",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups Partial Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups Partial Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups Partial Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups Partial Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups Partial Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /virtualization/cluster-groups/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups Update"
					]
				}
			}
		},
		{
			"displayName": "Cluster Count",
			"name": "cluster_count",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "cluster_count",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Groups Update"
					]
				}
			}
		},
		{
			"displayName": "GET /virtualization/cluster-types/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types List"
					]
				}
			}
		},
		{
			"displayName": "POST /virtualization/cluster-types/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types Create"
					]
				}
			}
		},
		{
			"displayName": "Cluster Count",
			"name": "cluster_count",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "cluster_count",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types Create"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types Create"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types Create"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types Create"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types Create"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /virtualization/cluster-types/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types Delete"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /virtualization/cluster-types/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types Read"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /virtualization/cluster-types/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Cluster Count",
			"name": "cluster_count",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "cluster_count",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types Partial Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types Partial Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types Partial Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types Partial Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types Partial Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /virtualization/cluster-types/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types Update"
					]
				}
			}
		},
		{
			"displayName": "Cluster Count",
			"name": "cluster_count",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "cluster_count",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Cluster Types Update"
					]
				}
			}
		},
		{
			"displayName": "GET /virtualization/clusters/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
					]
				}
			}
		},
		{
			"displayName": "Type ID",
			"name": "type_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "type_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
					]
				}
			}
		},
		{
			"displayName": "Type ID N",
			"name": "type_id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "type_id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
					]
				}
			}
		},
		{
			"displayName": "Type N",
			"name": "type__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "type__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters List"
					]
				}
			}
		},
		{
			"displayName": "POST /virtualization/clusters/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Create"
					]
				}
			}
		},
		{
			"displayName": "Comments",
			"name": "comments",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "comments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Create"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Create"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Create"
					]
				}
			}
		},
		{
			"displayName": "Device Count",
			"name": "device_count",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "device_count",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Create"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Create"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Create"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Create"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Create"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Create"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Create"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Create"
					]
				}
			}
		},
		{
			"displayName": "Virtualmachine Count",
			"name": "virtualmachine_count",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "virtualmachine_count",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Create"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /virtualization/clusters/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Delete"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /virtualization/clusters/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Read"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /virtualization/clusters/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Comments",
			"name": "comments",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "comments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Partial Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Partial Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Device Count",
			"name": "device_count",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "device_count",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Partial Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Partial Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Partial Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Partial Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Partial Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Partial Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Partial Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Partial Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Virtualmachine Count",
			"name": "virtualmachine_count",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "virtualmachine_count",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Partial Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /virtualization/clusters/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Update"
					]
				}
			}
		},
		{
			"displayName": "Comments",
			"name": "comments",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "comments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Update"
					]
				}
			}
		},
		{
			"displayName": "Device Count",
			"name": "device_count",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "device_count",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Update"
					]
				}
			}
		},
		{
			"displayName": "Virtualmachine Count",
			"name": "virtualmachine_count",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "virtualmachine_count",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Clusters Update"
					]
				}
			}
		},
		{
			"displayName": "GET /virtualization/interfaces/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
					]
				}
			}
		},
		{
			"displayName": "Enabled",
			"name": "enabled",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "enabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
					]
				}
			}
		},
		{
			"displayName": "Mtu",
			"name": "mtu",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "mtu",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
					]
				}
			}
		},
		{
			"displayName": "Mac Address",
			"name": "mac_address",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "mac_address",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
					]
				}
			}
		},
		{
			"displayName": "Mtu N",
			"name": "mtu__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "mtu__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
					]
				}
			}
		},
		{
			"displayName": "Mtu Lte",
			"name": "mtu__lte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "mtu__lte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
					]
				}
			}
		},
		{
			"displayName": "Mtu Lt",
			"name": "mtu__lt",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "mtu__lt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
					]
				}
			}
		},
		{
			"displayName": "Mtu Gte",
			"name": "mtu__gte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "mtu__gte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
					]
				}
			}
		},
		{
			"displayName": "Mtu Gt",
			"name": "mtu__gt",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "mtu__gt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
					]
				}
			}
		},
		{
			"displayName": "Mac Address N",
			"name": "mac_address__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "mac_address__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
					]
				}
			}
		},
		{
			"displayName": "Mac Address Ic",
			"name": "mac_address__ic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "mac_address__ic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
					]
				}
			}
		},
		{
			"displayName": "Mac Address Nic",
			"name": "mac_address__nic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "mac_address__nic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
					]
				}
			}
		},
		{
			"displayName": "Mac Address Iew",
			"name": "mac_address__iew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "mac_address__iew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
					]
				}
			}
		},
		{
			"displayName": "Mac Address Niew",
			"name": "mac_address__niew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "mac_address__niew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
					]
				}
			}
		},
		{
			"displayName": "Mac Address Isw",
			"name": "mac_address__isw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "mac_address__isw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
					]
				}
			}
		},
		{
			"displayName": "Mac Address Nisw",
			"name": "mac_address__nisw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "mac_address__nisw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
					]
				}
			}
		},
		{
			"displayName": "Mac Address Ie",
			"name": "mac_address__ie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "mac_address__ie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
					]
				}
			}
		},
		{
			"displayName": "Mac Address Nie",
			"name": "mac_address__nie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "mac_address__nie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces List"
					]
				}
			}
		},
		{
			"displayName": "POST /virtualization/interfaces/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Create"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Create"
					]
				}
			}
		},
		{
			"displayName": "Enabled",
			"name": "enabled",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "enabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Create"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Create"
					]
				}
			}
		},
		{
			"displayName": "Mac Address",
			"name": "mac_address",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "mac_address",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Create"
					]
				}
			}
		},
		{
			"displayName": "Mode",
			"name": "mode",
			"type": "options",
			"default": "access",
			"options": [
				{
					"name": "Access",
					"value": "access"
				},
				{
					"name": "Tagged",
					"value": "tagged"
				},
				{
					"name": "Tagged All",
					"value": "tagged-all"
				}
			],
			"routing": {
				"send": {
					"property": "mode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Create"
					]
				}
			}
		},
		{
			"displayName": "Mtu",
			"name": "mtu",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "mtu",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Create"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Create"
					]
				}
			}
		},
		{
			"displayName": "Tagged Vlans",
			"name": "tagged_vlans",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "tagged_vlans",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Create"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "virtual",
			"options": [
				{
					"name": "Virtual",
					"value": "virtual"
				},
				{
					"name": "Lag",
					"value": "lag"
				},
				{
					"name": "100 Base Tx",
					"value": "100base-tx"
				},
				{
					"name": "1000 Base T",
					"value": "1000base-t"
				},
				{
					"name": "2 5 Gbase T",
					"value": "2.5gbase-t"
				},
				{
					"name": "5 Gbase T",
					"value": "5gbase-t"
				},
				{
					"name": "10 Gbase T",
					"value": "10gbase-t"
				},
				{
					"name": "10 Gbase Cx 4",
					"value": "10gbase-cx4"
				},
				{
					"name": "1000 Base X Gbic",
					"value": "1000base-x-gbic"
				},
				{
					"name": "1000 Base X Sfp",
					"value": "1000base-x-sfp"
				},
				{
					"name": "10 Gbase X Sfpp",
					"value": "10gbase-x-sfpp"
				},
				{
					"name": "10 Gbase X Xfp",
					"value": "10gbase-x-xfp"
				},
				{
					"name": "10 Gbase X Xenpak",
					"value": "10gbase-x-xenpak"
				},
				{
					"name": "10 Gbase X X 2",
					"value": "10gbase-x-x2"
				},
				{
					"name": "25 Gbase X Sfp 28",
					"value": "25gbase-x-sfp28"
				},
				{
					"name": "40 Gbase X Qsfpp",
					"value": "40gbase-x-qsfpp"
				},
				{
					"name": "50 Gbase X Sfp 28",
					"value": "50gbase-x-sfp28"
				},
				{
					"name": "100 Gbase X Cfp",
					"value": "100gbase-x-cfp"
				},
				{
					"name": "100 Gbase X Cfp 2",
					"value": "100gbase-x-cfp2"
				},
				{
					"name": "200 Gbase X Cfp 2",
					"value": "200gbase-x-cfp2"
				},
				{
					"name": "100 Gbase X Cfp 4",
					"value": "100gbase-x-cfp4"
				},
				{
					"name": "100 Gbase X Cpak",
					"value": "100gbase-x-cpak"
				},
				{
					"name": "100 Gbase X Qsfp 28",
					"value": "100gbase-x-qsfp28"
				},
				{
					"name": "200 Gbase X Qsfp 56",
					"value": "200gbase-x-qsfp56"
				},
				{
					"name": "400 Gbase X Qsfpdd",
					"value": "400gbase-x-qsfpdd"
				},
				{
					"name": "400 Gbase X Osfp",
					"value": "400gbase-x-osfp"
				},
				{
					"name": "Ieee 802 11 A",
					"value": "ieee802.11a"
				},
				{
					"name": "Ieee 802 11 G",
					"value": "ieee802.11g"
				},
				{
					"name": "Ieee 802 11 N",
					"value": "ieee802.11n"
				},
				{
					"name": "Ieee 802 11 Ac",
					"value": "ieee802.11ac"
				},
				{
					"name": "Ieee 802 11 Ad",
					"value": "ieee802.11ad"
				},
				{
					"name": "Ieee 802 11 Ax",
					"value": "ieee802.11ax"
				},
				{
					"name": "Gsm",
					"value": "gsm"
				},
				{
					"name": "Cdma",
					"value": "cdma"
				},
				{
					"name": "Lte",
					"value": "lte"
				},
				{
					"name": "Sonet Oc 3",
					"value": "sonet-oc3"
				},
				{
					"name": "Sonet Oc 12",
					"value": "sonet-oc12"
				},
				{
					"name": "Sonet Oc 48",
					"value": "sonet-oc48"
				},
				{
					"name": "Sonet Oc 192",
					"value": "sonet-oc192"
				},
				{
					"name": "Sonet Oc 768",
					"value": "sonet-oc768"
				},
				{
					"name": "Sonet Oc 1920",
					"value": "sonet-oc1920"
				},
				{
					"name": "Sonet Oc 3840",
					"value": "sonet-oc3840"
				},
				{
					"name": "1 Gfc Sfp",
					"value": "1gfc-sfp"
				},
				{
					"name": "2 Gfc Sfp",
					"value": "2gfc-sfp"
				},
				{
					"name": "4 Gfc Sfp",
					"value": "4gfc-sfp"
				},
				{
					"name": "8 Gfc Sfpp",
					"value": "8gfc-sfpp"
				},
				{
					"name": "16 Gfc Sfpp",
					"value": "16gfc-sfpp"
				},
				{
					"name": "32 Gfc Sfp 28",
					"value": "32gfc-sfp28"
				},
				{
					"name": "128 Gfc Sfp 28",
					"value": "128gfc-sfp28"
				},
				{
					"name": "Infiniband Sdr",
					"value": "infiniband-sdr"
				},
				{
					"name": "Infiniband Ddr",
					"value": "infiniband-ddr"
				},
				{
					"name": "Infiniband Qdr",
					"value": "infiniband-qdr"
				},
				{
					"name": "Infiniband Fdr 10",
					"value": "infiniband-fdr10"
				},
				{
					"name": "Infiniband Fdr",
					"value": "infiniband-fdr"
				},
				{
					"name": "Infiniband Edr",
					"value": "infiniband-edr"
				},
				{
					"name": "Infiniband Hdr",
					"value": "infiniband-hdr"
				},
				{
					"name": "Infiniband Ndr",
					"value": "infiniband-ndr"
				},
				{
					"name": "Infiniband Xdr",
					"value": "infiniband-xdr"
				},
				{
					"name": "T 1",
					"value": "t1"
				},
				{
					"name": "E 1",
					"value": "e1"
				},
				{
					"name": "T 3",
					"value": "t3"
				},
				{
					"name": "E 3",
					"value": "e3"
				},
				{
					"name": "Cisco Stackwise",
					"value": "cisco-stackwise"
				},
				{
					"name": "Cisco Stackwise Plus",
					"value": "cisco-stackwise-plus"
				},
				{
					"name": "Cisco Flexstack",
					"value": "cisco-flexstack"
				},
				{
					"name": "Cisco Flexstack Plus",
					"value": "cisco-flexstack-plus"
				},
				{
					"name": "Juniper Vcp",
					"value": "juniper-vcp"
				},
				{
					"name": "Extreme Summitstack",
					"value": "extreme-summitstack"
				},
				{
					"name": "Extreme Summitstack 128",
					"value": "extreme-summitstack-128"
				},
				{
					"name": "Extreme Summitstack 256",
					"value": "extreme-summitstack-256"
				},
				{
					"name": "Extreme Summitstack 512",
					"value": "extreme-summitstack-512"
				},
				{
					"name": "Other",
					"value": "other"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Create"
					]
				}
			}
		},
		{
			"displayName": "Untagged Vlan",
			"name": "untagged_vlan",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "untagged_vlan",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Create"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Create"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /virtualization/interfaces/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Delete"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /virtualization/interfaces/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Read"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /virtualization/interfaces/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Partial Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Enabled",
			"name": "enabled",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "enabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Partial Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Mac Address",
			"name": "mac_address",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "mac_address",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Mode",
			"name": "mode",
			"type": "options",
			"default": "access",
			"options": [
				{
					"name": "Access",
					"value": "access"
				},
				{
					"name": "Tagged",
					"value": "tagged"
				},
				{
					"name": "Tagged All",
					"value": "tagged-all"
				}
			],
			"routing": {
				"send": {
					"property": "mode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Mtu",
			"name": "mtu",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "mtu",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Partial Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Tagged Vlans",
			"name": "tagged_vlans",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "tagged_vlans",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Partial Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Partial Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "virtual",
			"options": [
				{
					"name": "Virtual",
					"value": "virtual"
				},
				{
					"name": "Lag",
					"value": "lag"
				},
				{
					"name": "100 Base Tx",
					"value": "100base-tx"
				},
				{
					"name": "1000 Base T",
					"value": "1000base-t"
				},
				{
					"name": "2 5 Gbase T",
					"value": "2.5gbase-t"
				},
				{
					"name": "5 Gbase T",
					"value": "5gbase-t"
				},
				{
					"name": "10 Gbase T",
					"value": "10gbase-t"
				},
				{
					"name": "10 Gbase Cx 4",
					"value": "10gbase-cx4"
				},
				{
					"name": "1000 Base X Gbic",
					"value": "1000base-x-gbic"
				},
				{
					"name": "1000 Base X Sfp",
					"value": "1000base-x-sfp"
				},
				{
					"name": "10 Gbase X Sfpp",
					"value": "10gbase-x-sfpp"
				},
				{
					"name": "10 Gbase X Xfp",
					"value": "10gbase-x-xfp"
				},
				{
					"name": "10 Gbase X Xenpak",
					"value": "10gbase-x-xenpak"
				},
				{
					"name": "10 Gbase X X 2",
					"value": "10gbase-x-x2"
				},
				{
					"name": "25 Gbase X Sfp 28",
					"value": "25gbase-x-sfp28"
				},
				{
					"name": "40 Gbase X Qsfpp",
					"value": "40gbase-x-qsfpp"
				},
				{
					"name": "50 Gbase X Sfp 28",
					"value": "50gbase-x-sfp28"
				},
				{
					"name": "100 Gbase X Cfp",
					"value": "100gbase-x-cfp"
				},
				{
					"name": "100 Gbase X Cfp 2",
					"value": "100gbase-x-cfp2"
				},
				{
					"name": "200 Gbase X Cfp 2",
					"value": "200gbase-x-cfp2"
				},
				{
					"name": "100 Gbase X Cfp 4",
					"value": "100gbase-x-cfp4"
				},
				{
					"name": "100 Gbase X Cpak",
					"value": "100gbase-x-cpak"
				},
				{
					"name": "100 Gbase X Qsfp 28",
					"value": "100gbase-x-qsfp28"
				},
				{
					"name": "200 Gbase X Qsfp 56",
					"value": "200gbase-x-qsfp56"
				},
				{
					"name": "400 Gbase X Qsfpdd",
					"value": "400gbase-x-qsfpdd"
				},
				{
					"name": "400 Gbase X Osfp",
					"value": "400gbase-x-osfp"
				},
				{
					"name": "Ieee 802 11 A",
					"value": "ieee802.11a"
				},
				{
					"name": "Ieee 802 11 G",
					"value": "ieee802.11g"
				},
				{
					"name": "Ieee 802 11 N",
					"value": "ieee802.11n"
				},
				{
					"name": "Ieee 802 11 Ac",
					"value": "ieee802.11ac"
				},
				{
					"name": "Ieee 802 11 Ad",
					"value": "ieee802.11ad"
				},
				{
					"name": "Ieee 802 11 Ax",
					"value": "ieee802.11ax"
				},
				{
					"name": "Gsm",
					"value": "gsm"
				},
				{
					"name": "Cdma",
					"value": "cdma"
				},
				{
					"name": "Lte",
					"value": "lte"
				},
				{
					"name": "Sonet Oc 3",
					"value": "sonet-oc3"
				},
				{
					"name": "Sonet Oc 12",
					"value": "sonet-oc12"
				},
				{
					"name": "Sonet Oc 48",
					"value": "sonet-oc48"
				},
				{
					"name": "Sonet Oc 192",
					"value": "sonet-oc192"
				},
				{
					"name": "Sonet Oc 768",
					"value": "sonet-oc768"
				},
				{
					"name": "Sonet Oc 1920",
					"value": "sonet-oc1920"
				},
				{
					"name": "Sonet Oc 3840",
					"value": "sonet-oc3840"
				},
				{
					"name": "1 Gfc Sfp",
					"value": "1gfc-sfp"
				},
				{
					"name": "2 Gfc Sfp",
					"value": "2gfc-sfp"
				},
				{
					"name": "4 Gfc Sfp",
					"value": "4gfc-sfp"
				},
				{
					"name": "8 Gfc Sfpp",
					"value": "8gfc-sfpp"
				},
				{
					"name": "16 Gfc Sfpp",
					"value": "16gfc-sfpp"
				},
				{
					"name": "32 Gfc Sfp 28",
					"value": "32gfc-sfp28"
				},
				{
					"name": "128 Gfc Sfp 28",
					"value": "128gfc-sfp28"
				},
				{
					"name": "Infiniband Sdr",
					"value": "infiniband-sdr"
				},
				{
					"name": "Infiniband Ddr",
					"value": "infiniband-ddr"
				},
				{
					"name": "Infiniband Qdr",
					"value": "infiniband-qdr"
				},
				{
					"name": "Infiniband Fdr 10",
					"value": "infiniband-fdr10"
				},
				{
					"name": "Infiniband Fdr",
					"value": "infiniband-fdr"
				},
				{
					"name": "Infiniband Edr",
					"value": "infiniband-edr"
				},
				{
					"name": "Infiniband Hdr",
					"value": "infiniband-hdr"
				},
				{
					"name": "Infiniband Ndr",
					"value": "infiniband-ndr"
				},
				{
					"name": "Infiniband Xdr",
					"value": "infiniband-xdr"
				},
				{
					"name": "T 1",
					"value": "t1"
				},
				{
					"name": "E 1",
					"value": "e1"
				},
				{
					"name": "T 3",
					"value": "t3"
				},
				{
					"name": "E 3",
					"value": "e3"
				},
				{
					"name": "Cisco Stackwise",
					"value": "cisco-stackwise"
				},
				{
					"name": "Cisco Stackwise Plus",
					"value": "cisco-stackwise-plus"
				},
				{
					"name": "Cisco Flexstack",
					"value": "cisco-flexstack"
				},
				{
					"name": "Cisco Flexstack Plus",
					"value": "cisco-flexstack-plus"
				},
				{
					"name": "Juniper Vcp",
					"value": "juniper-vcp"
				},
				{
					"name": "Extreme Summitstack",
					"value": "extreme-summitstack"
				},
				{
					"name": "Extreme Summitstack 128",
					"value": "extreme-summitstack-128"
				},
				{
					"name": "Extreme Summitstack 256",
					"value": "extreme-summitstack-256"
				},
				{
					"name": "Extreme Summitstack 512",
					"value": "extreme-summitstack-512"
				},
				{
					"name": "Other",
					"value": "other"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Untagged Vlan",
			"name": "untagged_vlan",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "untagged_vlan",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Partial Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Partial Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /virtualization/interfaces/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Update"
					]
				}
			}
		},
		{
			"displayName": "Enabled",
			"name": "enabled",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "enabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Update"
					]
				}
			}
		},
		{
			"displayName": "Mac Address",
			"name": "mac_address",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "mac_address",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Update"
					]
				}
			}
		},
		{
			"displayName": "Mode",
			"name": "mode",
			"type": "options",
			"default": "access",
			"options": [
				{
					"name": "Access",
					"value": "access"
				},
				{
					"name": "Tagged",
					"value": "tagged"
				},
				{
					"name": "Tagged All",
					"value": "tagged-all"
				}
			],
			"routing": {
				"send": {
					"property": "mode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Update"
					]
				}
			}
		},
		{
			"displayName": "Mtu",
			"name": "mtu",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "mtu",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Update"
					]
				}
			}
		},
		{
			"displayName": "Tagged Vlans",
			"name": "tagged_vlans",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "tagged_vlans",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "virtual",
			"options": [
				{
					"name": "Virtual",
					"value": "virtual"
				},
				{
					"name": "Lag",
					"value": "lag"
				},
				{
					"name": "100 Base Tx",
					"value": "100base-tx"
				},
				{
					"name": "1000 Base T",
					"value": "1000base-t"
				},
				{
					"name": "2 5 Gbase T",
					"value": "2.5gbase-t"
				},
				{
					"name": "5 Gbase T",
					"value": "5gbase-t"
				},
				{
					"name": "10 Gbase T",
					"value": "10gbase-t"
				},
				{
					"name": "10 Gbase Cx 4",
					"value": "10gbase-cx4"
				},
				{
					"name": "1000 Base X Gbic",
					"value": "1000base-x-gbic"
				},
				{
					"name": "1000 Base X Sfp",
					"value": "1000base-x-sfp"
				},
				{
					"name": "10 Gbase X Sfpp",
					"value": "10gbase-x-sfpp"
				},
				{
					"name": "10 Gbase X Xfp",
					"value": "10gbase-x-xfp"
				},
				{
					"name": "10 Gbase X Xenpak",
					"value": "10gbase-x-xenpak"
				},
				{
					"name": "10 Gbase X X 2",
					"value": "10gbase-x-x2"
				},
				{
					"name": "25 Gbase X Sfp 28",
					"value": "25gbase-x-sfp28"
				},
				{
					"name": "40 Gbase X Qsfpp",
					"value": "40gbase-x-qsfpp"
				},
				{
					"name": "50 Gbase X Sfp 28",
					"value": "50gbase-x-sfp28"
				},
				{
					"name": "100 Gbase X Cfp",
					"value": "100gbase-x-cfp"
				},
				{
					"name": "100 Gbase X Cfp 2",
					"value": "100gbase-x-cfp2"
				},
				{
					"name": "200 Gbase X Cfp 2",
					"value": "200gbase-x-cfp2"
				},
				{
					"name": "100 Gbase X Cfp 4",
					"value": "100gbase-x-cfp4"
				},
				{
					"name": "100 Gbase X Cpak",
					"value": "100gbase-x-cpak"
				},
				{
					"name": "100 Gbase X Qsfp 28",
					"value": "100gbase-x-qsfp28"
				},
				{
					"name": "200 Gbase X Qsfp 56",
					"value": "200gbase-x-qsfp56"
				},
				{
					"name": "400 Gbase X Qsfpdd",
					"value": "400gbase-x-qsfpdd"
				},
				{
					"name": "400 Gbase X Osfp",
					"value": "400gbase-x-osfp"
				},
				{
					"name": "Ieee 802 11 A",
					"value": "ieee802.11a"
				},
				{
					"name": "Ieee 802 11 G",
					"value": "ieee802.11g"
				},
				{
					"name": "Ieee 802 11 N",
					"value": "ieee802.11n"
				},
				{
					"name": "Ieee 802 11 Ac",
					"value": "ieee802.11ac"
				},
				{
					"name": "Ieee 802 11 Ad",
					"value": "ieee802.11ad"
				},
				{
					"name": "Ieee 802 11 Ax",
					"value": "ieee802.11ax"
				},
				{
					"name": "Gsm",
					"value": "gsm"
				},
				{
					"name": "Cdma",
					"value": "cdma"
				},
				{
					"name": "Lte",
					"value": "lte"
				},
				{
					"name": "Sonet Oc 3",
					"value": "sonet-oc3"
				},
				{
					"name": "Sonet Oc 12",
					"value": "sonet-oc12"
				},
				{
					"name": "Sonet Oc 48",
					"value": "sonet-oc48"
				},
				{
					"name": "Sonet Oc 192",
					"value": "sonet-oc192"
				},
				{
					"name": "Sonet Oc 768",
					"value": "sonet-oc768"
				},
				{
					"name": "Sonet Oc 1920",
					"value": "sonet-oc1920"
				},
				{
					"name": "Sonet Oc 3840",
					"value": "sonet-oc3840"
				},
				{
					"name": "1 Gfc Sfp",
					"value": "1gfc-sfp"
				},
				{
					"name": "2 Gfc Sfp",
					"value": "2gfc-sfp"
				},
				{
					"name": "4 Gfc Sfp",
					"value": "4gfc-sfp"
				},
				{
					"name": "8 Gfc Sfpp",
					"value": "8gfc-sfpp"
				},
				{
					"name": "16 Gfc Sfpp",
					"value": "16gfc-sfpp"
				},
				{
					"name": "32 Gfc Sfp 28",
					"value": "32gfc-sfp28"
				},
				{
					"name": "128 Gfc Sfp 28",
					"value": "128gfc-sfp28"
				},
				{
					"name": "Infiniband Sdr",
					"value": "infiniband-sdr"
				},
				{
					"name": "Infiniband Ddr",
					"value": "infiniband-ddr"
				},
				{
					"name": "Infiniband Qdr",
					"value": "infiniband-qdr"
				},
				{
					"name": "Infiniband Fdr 10",
					"value": "infiniband-fdr10"
				},
				{
					"name": "Infiniband Fdr",
					"value": "infiniband-fdr"
				},
				{
					"name": "Infiniband Edr",
					"value": "infiniband-edr"
				},
				{
					"name": "Infiniband Hdr",
					"value": "infiniband-hdr"
				},
				{
					"name": "Infiniband Ndr",
					"value": "infiniband-ndr"
				},
				{
					"name": "Infiniband Xdr",
					"value": "infiniband-xdr"
				},
				{
					"name": "T 1",
					"value": "t1"
				},
				{
					"name": "E 1",
					"value": "e1"
				},
				{
					"name": "T 3",
					"value": "t3"
				},
				{
					"name": "E 3",
					"value": "e3"
				},
				{
					"name": "Cisco Stackwise",
					"value": "cisco-stackwise"
				},
				{
					"name": "Cisco Stackwise Plus",
					"value": "cisco-stackwise-plus"
				},
				{
					"name": "Cisco Flexstack",
					"value": "cisco-flexstack"
				},
				{
					"name": "Cisco Flexstack Plus",
					"value": "cisco-flexstack-plus"
				},
				{
					"name": "Juniper Vcp",
					"value": "juniper-vcp"
				},
				{
					"name": "Extreme Summitstack",
					"value": "extreme-summitstack"
				},
				{
					"name": "Extreme Summitstack 128",
					"value": "extreme-summitstack-128"
				},
				{
					"name": "Extreme Summitstack 256",
					"value": "extreme-summitstack-256"
				},
				{
					"name": "Extreme Summitstack 512",
					"value": "extreme-summitstack-512"
				},
				{
					"name": "Other",
					"value": "other"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Update"
					]
				}
			}
		},
		{
			"displayName": "Untagged Vlan",
			"name": "untagged_vlan",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "untagged_vlan",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Interfaces Update"
					]
				}
			}
		},
		{
			"displayName": "GET /virtualization/virtual-machines/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Cluster",
			"name": "cluster",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "cluster",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Vcpus",
			"name": "vcpus",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "vcpus",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Memory",
			"name": "memory",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "memory",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Disk",
			"name": "disk",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "disk",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Local Context Data",
			"name": "local_context_data",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "local_context_data",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Cluster Group ID",
			"name": "cluster_group_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "cluster_group_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Cluster Group",
			"name": "cluster_group",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "cluster_group",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Cluster Type ID",
			"name": "cluster_type_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "cluster_type_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Cluster Type",
			"name": "cluster_type",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "cluster_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Cluster ID",
			"name": "cluster_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "cluster_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Platform ID",
			"name": "platform_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "platform_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Platform",
			"name": "platform",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "platform",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Mac Address",
			"name": "mac_address",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "mac_address",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Cluster N",
			"name": "cluster__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "cluster__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Vcpus N",
			"name": "vcpus__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "vcpus__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Vcpus Lte",
			"name": "vcpus__lte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "vcpus__lte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Vcpus Lt",
			"name": "vcpus__lt",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "vcpus__lt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Vcpus Gte",
			"name": "vcpus__gte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "vcpus__gte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Vcpus Gt",
			"name": "vcpus__gt",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "vcpus__gt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Memory N",
			"name": "memory__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "memory__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Memory Lte",
			"name": "memory__lte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "memory__lte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Memory Lt",
			"name": "memory__lt",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "memory__lt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Memory Gte",
			"name": "memory__gte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "memory__gte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Memory Gt",
			"name": "memory__gt",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "memory__gt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Disk N",
			"name": "disk__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "disk__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Disk Lte",
			"name": "disk__lte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "disk__lte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Disk Lt",
			"name": "disk__lt",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "disk__lt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Disk Gte",
			"name": "disk__gte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "disk__gte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Disk Gt",
			"name": "disk__gt",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "disk__gt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Cluster Group ID N",
			"name": "cluster_group_id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "cluster_group_id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Cluster Group N",
			"name": "cluster_group__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "cluster_group__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Cluster Type ID N",
			"name": "cluster_type_id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "cluster_type_id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Cluster Type N",
			"name": "cluster_type__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "cluster_type__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Cluster ID N",
			"name": "cluster_id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "cluster_id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Platform ID N",
			"name": "platform_id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "platform_id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Platform N",
			"name": "platform__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "platform__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Mac Address N",
			"name": "mac_address__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "mac_address__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Mac Address Ic",
			"name": "mac_address__ic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "mac_address__ic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Mac Address Nic",
			"name": "mac_address__nic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "mac_address__nic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Mac Address Iew",
			"name": "mac_address__iew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "mac_address__iew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Mac Address Niew",
			"name": "mac_address__niew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "mac_address__niew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Mac Address Isw",
			"name": "mac_address__isw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "mac_address__isw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Mac Address Nisw",
			"name": "mac_address__nisw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "mac_address__nisw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Mac Address Ie",
			"name": "mac_address__ie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "mac_address__ie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "Mac Address Nie",
			"name": "mac_address__nie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "mac_address__nie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines List"
					]
				}
			}
		},
		{
			"displayName": "POST /virtualization/virtual-machines/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Cluster",
			"name": "cluster",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "cluster",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Create"
					]
				}
			}
		},
		{
			"displayName": "Comments",
			"name": "comments",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "comments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Create"
					]
				}
			}
		},
		{
			"displayName": "Config Context",
			"name": "config_context",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "config_context",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Create"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Create"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Create"
					]
				}
			}
		},
		{
			"displayName": "Disk",
			"name": "disk",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "disk",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Create"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Create"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Create"
					]
				}
			}
		},
		{
			"displayName": "Local Context Data",
			"name": "local_context_data",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "local_context_data",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Create"
					]
				}
			}
		},
		{
			"displayName": "Memory",
			"name": "memory",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "memory",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Create"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Create"
					]
				}
			}
		},
		{
			"displayName": "Platform",
			"name": "platform",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "platform",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Create"
					]
				}
			}
		},
		{
			"displayName": "Primary Ip",
			"name": "primary_ip",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "primary_ip",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Create"
					]
				}
			}
		},
		{
			"displayName": "Primary Ip 4",
			"name": "primary_ip4",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "primary_ip4",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Create"
					]
				}
			}
		},
		{
			"displayName": "Primary Ip 6",
			"name": "primary_ip6",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "primary_ip6",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Create"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Create"
					]
				}
			}
		},
		{
			"displayName": "Site",
			"name": "site",
			"type": "string",
			"default": "",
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Create"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "offline",
			"options": [
				{
					"name": "Offline",
					"value": "offline"
				},
				{
					"name": "Active",
					"value": "active"
				},
				{
					"name": "Planned",
					"value": "planned"
				},
				{
					"name": "Staged",
					"value": "staged"
				},
				{
					"name": "Failed",
					"value": "failed"
				},
				{
					"name": "Decommissioning",
					"value": "decommissioning"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Create"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Create"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Create"
					]
				}
			}
		},
		{
			"displayName": "Vcpus",
			"name": "vcpus",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "vcpus",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Create"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /virtualization/virtual-machines/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Delete"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /virtualization/virtual-machines/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Read"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /virtualization/virtual-machines/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Partial Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Cluster",
			"name": "cluster",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "cluster",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Comments",
			"name": "comments",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "comments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Config Context",
			"name": "config_context",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "config_context",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Partial Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Partial Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Disk",
			"name": "disk",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "disk",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Partial Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Partial Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Local Context Data",
			"name": "local_context_data",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "local_context_data",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Memory",
			"name": "memory",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "memory",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Partial Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Platform",
			"name": "platform",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "platform",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Primary Ip",
			"name": "primary_ip",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "primary_ip",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Primary Ip 4",
			"name": "primary_ip4",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "primary_ip4",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Primary Ip 6",
			"name": "primary_ip6",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "primary_ip6",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Partial Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Site",
			"name": "site",
			"type": "string",
			"default": "",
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "offline",
			"options": [
				{
					"name": "Offline",
					"value": "offline"
				},
				{
					"name": "Active",
					"value": "active"
				},
				{
					"name": "Planned",
					"value": "planned"
				},
				{
					"name": "Staged",
					"value": "staged"
				},
				{
					"name": "Failed",
					"value": "failed"
				},
				{
					"name": "Decommissioning",
					"value": "decommissioning"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Partial Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Partial Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Vcpus",
			"name": "vcpus",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "vcpus",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Partial Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /virtualization/virtual-machines/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Cluster",
			"name": "cluster",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "cluster",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Update"
					]
				}
			}
		},
		{
			"displayName": "Comments",
			"name": "comments",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "comments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Update"
					]
				}
			}
		},
		{
			"displayName": "Config Context",
			"name": "config_context",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "config_context",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Update"
					]
				}
			}
		},
		{
			"displayName": "Disk",
			"name": "disk",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "disk",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Update"
					]
				}
			}
		},
		{
			"displayName": "Local Context Data",
			"name": "local_context_data",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "local_context_data",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Update"
					]
				}
			}
		},
		{
			"displayName": "Memory",
			"name": "memory",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "memory",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Update"
					]
				}
			}
		},
		{
			"displayName": "Platform",
			"name": "platform",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "platform",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Update"
					]
				}
			}
		},
		{
			"displayName": "Primary Ip",
			"name": "primary_ip",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "primary_ip",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Update"
					]
				}
			}
		},
		{
			"displayName": "Primary Ip 4",
			"name": "primary_ip4",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "primary_ip4",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Update"
					]
				}
			}
		},
		{
			"displayName": "Primary Ip 6",
			"name": "primary_ip6",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "primary_ip6",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Update"
					]
				}
			}
		},
		{
			"displayName": "Site",
			"name": "site",
			"type": "string",
			"default": "",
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Update"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "offline",
			"options": [
				{
					"name": "Offline",
					"value": "offline"
				},
				{
					"name": "Active",
					"value": "active"
				},
				{
					"name": "Planned",
					"value": "planned"
				},
				{
					"name": "Staged",
					"value": "staged"
				},
				{
					"name": "Failed",
					"value": "failed"
				},
				{
					"name": "Decommissioning",
					"value": "decommissioning"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Update"
					]
				}
			}
		},
		{
			"displayName": "Vcpus",
			"name": "vcpus",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "vcpus",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Update"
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
						"Virtualization"
					],
					"operation": [
						"Virtualization Virtual Machines Update"
					]
				}
			}
		},
];
