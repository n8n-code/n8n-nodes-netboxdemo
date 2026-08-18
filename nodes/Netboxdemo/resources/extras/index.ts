import type { INodeProperties } from 'n8n-workflow';

export const extrasDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					]
				}
			},
			"options": [
				{
					"name": "Extras Custom Field Choices List",
					"value": "Extras Custom Field Choices List",
					"action": "Extras Custom Field Choices List",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/extras/_custom_field_choices/"
						}
					}
				},
				{
					"name": "Extras Custom Field Choices Read",
					"value": "Extras Custom Field Choices Read",
					"action": "Extras Custom Field Choices Read",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/extras/_custom_field_choices/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Extras Config Contexts List",
					"value": "Extras Config Contexts List",
					"action": "Extras Config Contexts List",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/extras/config-contexts/"
						}
					}
				},
				{
					"name": "Extras Config Contexts Create",
					"value": "Extras Config Contexts Create",
					"action": "Extras Config Contexts Create",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/extras/config-contexts/"
						}
					}
				},
				{
					"name": "Extras Config Contexts Delete",
					"value": "Extras Config Contexts Delete",
					"action": "Extras Config Contexts Delete",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/extras/config-contexts/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Extras Config Contexts Read",
					"value": "Extras Config Contexts Read",
					"action": "Extras Config Contexts Read",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/extras/config-contexts/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Extras Config Contexts Partial Update",
					"value": "Extras Config Contexts Partial Update",
					"action": "Extras Config Contexts Partial Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/extras/config-contexts/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Extras Config Contexts Update",
					"value": "Extras Config Contexts Update",
					"action": "Extras Config Contexts Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/extras/config-contexts/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Extras Export Templates List",
					"value": "Extras Export Templates List",
					"action": "Extras Export Templates List",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/extras/export-templates/"
						}
					}
				},
				{
					"name": "Extras Export Templates Create",
					"value": "Extras Export Templates Create",
					"action": "Extras Export Templates Create",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/extras/export-templates/"
						}
					}
				},
				{
					"name": "Extras Export Templates Delete",
					"value": "Extras Export Templates Delete",
					"action": "Extras Export Templates Delete",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/extras/export-templates/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Extras Export Templates Read",
					"value": "Extras Export Templates Read",
					"action": "Extras Export Templates Read",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/extras/export-templates/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Extras Export Templates Partial Update",
					"value": "Extras Export Templates Partial Update",
					"action": "Extras Export Templates Partial Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/extras/export-templates/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Extras Export Templates Update",
					"value": "Extras Export Templates Update",
					"action": "Extras Export Templates Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/extras/export-templates/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Extras Graphs List",
					"value": "Extras Graphs List",
					"action": "Extras Graphs List",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/extras/graphs/"
						}
					}
				},
				{
					"name": "Extras Graphs Create",
					"value": "Extras Graphs Create",
					"action": "Extras Graphs Create",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/extras/graphs/"
						}
					}
				},
				{
					"name": "Extras Graphs Delete",
					"value": "Extras Graphs Delete",
					"action": "Extras Graphs Delete",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/extras/graphs/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Extras Graphs Read",
					"value": "Extras Graphs Read",
					"action": "Extras Graphs Read",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/extras/graphs/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Extras Graphs Partial Update",
					"value": "Extras Graphs Partial Update",
					"action": "Extras Graphs Partial Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/extras/graphs/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Extras Graphs Update",
					"value": "Extras Graphs Update",
					"action": "Extras Graphs Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/extras/graphs/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Extras Image Attachments List",
					"value": "Extras Image Attachments List",
					"action": "Extras Image Attachments List",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/extras/image-attachments/"
						}
					}
				},
				{
					"name": "Extras Image Attachments Create",
					"value": "Extras Image Attachments Create",
					"action": "Extras Image Attachments Create",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/extras/image-attachments/"
						}
					}
				},
				{
					"name": "Extras Image Attachments Delete",
					"value": "Extras Image Attachments Delete",
					"action": "Extras Image Attachments Delete",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/extras/image-attachments/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Extras Image Attachments Read",
					"value": "Extras Image Attachments Read",
					"action": "Extras Image Attachments Read",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/extras/image-attachments/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Extras Image Attachments Partial Update",
					"value": "Extras Image Attachments Partial Update",
					"action": "Extras Image Attachments Partial Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/extras/image-attachments/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Extras Image Attachments Update",
					"value": "Extras Image Attachments Update",
					"action": "Extras Image Attachments Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/extras/image-attachments/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Extras Object Changes List",
					"value": "Extras Object Changes List",
					"action": "Extras Object Changes List",
					"description": "Retrieve a list of recent changes.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/extras/object-changes/"
						}
					}
				},
				{
					"name": "Extras Object Changes Read",
					"value": "Extras Object Changes Read",
					"action": "Extras Object Changes Read",
					"description": "Retrieve a list of recent changes.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/extras/object-changes/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Extras Reports List",
					"value": "Extras Reports List",
					"action": "Extras Reports List",
					"description": "Compile all reports and their related results (if any). Result data is deferred in the list view.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/extras/reports/"
						}
					}
				},
				{
					"name": "Extras Reports Read",
					"value": "Extras Reports Read",
					"action": "Extras Reports Read",
					"description": "Retrieve a single Report identified as \"<module>.<report>\".",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/extras/reports/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Extras Reports Run",
					"value": "Extras Reports Run",
					"action": "Extras Reports Run",
					"description": "Run a Report and create a new ReportResult, overwriting any previous result for the Report.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/extras/reports/{{$parameter[\"id\"]}}/run/"
						}
					}
				},
				{
					"name": "Extras Scripts List",
					"value": "Extras Scripts List",
					"action": "Extras Scripts List",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/extras/scripts/"
						}
					}
				},
				{
					"name": "Extras Scripts Read",
					"value": "Extras Scripts Read",
					"action": "Extras Scripts Read",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/extras/scripts/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Extras Tags List",
					"value": "Extras Tags List",
					"action": "Extras Tags List",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/extras/tags/"
						}
					}
				},
				{
					"name": "Extras Tags Create",
					"value": "Extras Tags Create",
					"action": "Extras Tags Create",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/extras/tags/"
						}
					}
				},
				{
					"name": "Extras Tags Delete",
					"value": "Extras Tags Delete",
					"action": "Extras Tags Delete",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/extras/tags/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Extras Tags Read",
					"value": "Extras Tags Read",
					"action": "Extras Tags Read",
					"description": "Call to super to allow for caching",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/extras/tags/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Extras Tags Partial Update",
					"value": "Extras Tags Partial Update",
					"action": "Extras Tags Partial Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/extras/tags/{{$parameter[\"id\"]}}/"
						}
					}
				},
				{
					"name": "Extras Tags Update",
					"value": "Extras Tags Update",
					"action": "Extras Tags Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/extras/tags/{{$parameter[\"id\"]}}/"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /extras/_custom_field_choices/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Custom Field Choices List"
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
						"Extras"
					],
					"operation": [
						"Extras Custom Field Choices List"
					]
				}
			}
		},
		{
			"displayName": "GET /extras/_custom_field_choices/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Custom Field Choices Read"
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
						"Extras"
					],
					"operation": [
						"Extras Custom Field Choices Read"
					]
				}
			}
		},
		{
			"displayName": "GET /extras/config-contexts/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
					]
				}
			}
		},
		{
			"displayName": "Is Active",
			"name": "is_active",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "is_active",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts List"
					]
				}
			}
		},
		{
			"displayName": "POST /extras/config-contexts/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Create"
					]
				}
			}
		},
		{
			"displayName": "Cluster Groups",
			"name": "cluster_groups",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "cluster_groups",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Create"
					]
				}
			}
		},
		{
			"displayName": "Clusters",
			"name": "clusters",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "clusters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Data",
			"name": "data",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "data",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Create"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Create"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Create"
					]
				}
			}
		},
		{
			"displayName": "Is Active",
			"name": "is_active",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "is_active",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Create"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Create"
					]
				}
			}
		},
		{
			"displayName": "Platforms",
			"name": "platforms",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "platforms",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Create"
					]
				}
			}
		},
		{
			"displayName": "Regions",
			"name": "regions",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "regions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Create"
					]
				}
			}
		},
		{
			"displayName": "Roles",
			"name": "roles",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "roles",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Create"
					]
				}
			}
		},
		{
			"displayName": "Sites",
			"name": "sites",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "sites",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Create"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Create"
					]
				}
			}
		},
		{
			"displayName": "Tenant Groups",
			"name": "tenant_groups",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "tenant_groups",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Create"
					]
				}
			}
		},
		{
			"displayName": "Tenants",
			"name": "tenants",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "tenants",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Create"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Create"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /extras/config-contexts/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Delete"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /extras/config-contexts/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Read"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /extras/config-contexts/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Cluster Groups",
			"name": "cluster_groups",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "cluster_groups",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Clusters",
			"name": "clusters",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "clusters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Partial Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Data",
			"name": "data",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "data",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Partial Update"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Partial Update"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Is Active",
			"name": "is_active",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "is_active",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Partial Update"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Platforms",
			"name": "platforms",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "platforms",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Regions",
			"name": "regions",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "regions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Roles",
			"name": "roles",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "roles",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Sites",
			"name": "sites",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "sites",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Partial Update"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Tenant Groups",
			"name": "tenant_groups",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "tenant_groups",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Tenants",
			"name": "tenants",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "tenants",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Partial Update"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Partial Update"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /extras/config-contexts/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Update"
					]
				}
			}
		},
		{
			"displayName": "Cluster Groups",
			"name": "cluster_groups",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "cluster_groups",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Update"
					]
				}
			}
		},
		{
			"displayName": "Clusters",
			"name": "clusters",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "clusters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Data",
			"name": "data",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "data",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Update"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Update"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Update"
					]
				}
			}
		},
		{
			"displayName": "Is Active",
			"name": "is_active",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "is_active",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Update"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Update"
					]
				}
			}
		},
		{
			"displayName": "Platforms",
			"name": "platforms",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "platforms",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Update"
					]
				}
			}
		},
		{
			"displayName": "Regions",
			"name": "regions",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "regions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Update"
					]
				}
			}
		},
		{
			"displayName": "Roles",
			"name": "roles",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "roles",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Update"
					]
				}
			}
		},
		{
			"displayName": "Sites",
			"name": "sites",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "sites",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Update"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Update"
					]
				}
			}
		},
		{
			"displayName": "Tenant Groups",
			"name": "tenant_groups",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "tenant_groups",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Update"
					]
				}
			}
		},
		{
			"displayName": "Tenants",
			"name": "tenants",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "tenants",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Update"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Update"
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
						"Extras"
					],
					"operation": [
						"Extras Config Contexts Update"
					]
				}
			}
		},
		{
			"displayName": "GET /extras/export-templates/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Export Templates List"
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
						"Extras"
					],
					"operation": [
						"Extras Export Templates List"
					]
				}
			}
		},
		{
			"displayName": "Content Type",
			"name": "content_type",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "content_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Export Templates List"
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
						"Extras"
					],
					"operation": [
						"Extras Export Templates List"
					]
				}
			}
		},
		{
			"displayName": "Template Language",
			"name": "template_language",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "template_language",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Export Templates List"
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
						"Extras"
					],
					"operation": [
						"Extras Export Templates List"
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
						"Extras"
					],
					"operation": [
						"Extras Export Templates List"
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
						"Extras"
					],
					"operation": [
						"Extras Export Templates List"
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
						"Extras"
					],
					"operation": [
						"Extras Export Templates List"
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
						"Extras"
					],
					"operation": [
						"Extras Export Templates List"
					]
				}
			}
		},
		{
			"displayName": "Content Type N",
			"name": "content_type__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "content_type__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Export Templates List"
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
						"Extras"
					],
					"operation": [
						"Extras Export Templates List"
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
						"Extras"
					],
					"operation": [
						"Extras Export Templates List"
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
						"Extras"
					],
					"operation": [
						"Extras Export Templates List"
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
						"Extras"
					],
					"operation": [
						"Extras Export Templates List"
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
						"Extras"
					],
					"operation": [
						"Extras Export Templates List"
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
						"Extras"
					],
					"operation": [
						"Extras Export Templates List"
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
						"Extras"
					],
					"operation": [
						"Extras Export Templates List"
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
						"Extras"
					],
					"operation": [
						"Extras Export Templates List"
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
						"Extras"
					],
					"operation": [
						"Extras Export Templates List"
					]
				}
			}
		},
		{
			"displayName": "Template Language N",
			"name": "template_language__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "template_language__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Export Templates List"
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
						"Extras"
					],
					"operation": [
						"Extras Export Templates List"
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
						"Extras"
					],
					"operation": [
						"Extras Export Templates List"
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
						"Extras"
					],
					"operation": [
						"Extras Export Templates List"
					]
				}
			}
		},
		{
			"displayName": "POST /extras/export-templates/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Export Templates Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Content Type",
			"name": "content_type",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "content_type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Export Templates Create"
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
						"Extras"
					],
					"operation": [
						"Extras Export Templates Create"
					]
				}
			}
		},
		{
			"displayName": "File Extension",
			"name": "file_extension",
			"type": "string",
			"default": "",
			"description": "Extension to append to the rendered filename",
			"routing": {
				"send": {
					"property": "file_extension",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Export Templates Create"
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
						"Extras"
					],
					"operation": [
						"Extras Export Templates Create"
					]
				}
			}
		},
		{
			"displayName": "Mime Type",
			"name": "mime_type",
			"type": "string",
			"default": "",
			"description": "Defaults to <code>text/plain</code>",
			"routing": {
				"send": {
					"property": "mime_type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Export Templates Create"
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
						"Extras"
					],
					"operation": [
						"Extras Export Templates Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Template Code",
			"name": "template_code",
			"type": "string",
			"default": "",
			"description": "The list of objects being exported is passed as a context variable named <code>queryset</code>.",
			"routing": {
				"send": {
					"property": "template_code",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Export Templates Create"
					]
				}
			}
		},
		{
			"displayName": "Template Language",
			"name": "template_language",
			"type": "options",
			"default": "django",
			"options": [
				{
					"name": "Django",
					"value": "django"
				},
				{
					"name": "Jinja 2",
					"value": "jinja2"
				}
			],
			"routing": {
				"send": {
					"property": "template_language",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Export Templates Create"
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
						"Extras"
					],
					"operation": [
						"Extras Export Templates Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /extras/export-templates/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Export Templates Delete"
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
						"Extras"
					],
					"operation": [
						"Extras Export Templates Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /extras/export-templates/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Export Templates Read"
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
						"Extras"
					],
					"operation": [
						"Extras Export Templates Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /extras/export-templates/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Export Templates Partial Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Content Type",
			"name": "content_type",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "content_type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Export Templates Partial Update"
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
						"Extras"
					],
					"operation": [
						"Extras Export Templates Partial Update"
					]
				}
			}
		},
		{
			"displayName": "File Extension",
			"name": "file_extension",
			"type": "string",
			"default": "",
			"description": "Extension to append to the rendered filename",
			"routing": {
				"send": {
					"property": "file_extension",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Export Templates Partial Update"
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
						"Extras"
					],
					"operation": [
						"Extras Export Templates Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Mime Type",
			"name": "mime_type",
			"type": "string",
			"default": "",
			"description": "Defaults to <code>text/plain</code>",
			"routing": {
				"send": {
					"property": "mime_type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Export Templates Partial Update"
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
						"Extras"
					],
					"operation": [
						"Extras Export Templates Partial Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Template Code",
			"name": "template_code",
			"type": "string",
			"default": "",
			"description": "The list of objects being exported is passed as a context variable named <code>queryset</code>.",
			"routing": {
				"send": {
					"property": "template_code",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Export Templates Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Template Language",
			"name": "template_language",
			"type": "options",
			"default": "django",
			"options": [
				{
					"name": "Django",
					"value": "django"
				},
				{
					"name": "Jinja 2",
					"value": "jinja2"
				}
			],
			"routing": {
				"send": {
					"property": "template_language",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Export Templates Partial Update"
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
						"Extras"
					],
					"operation": [
						"Extras Export Templates Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /extras/export-templates/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Export Templates Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Content Type",
			"name": "content_type",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "content_type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Export Templates Update"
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
						"Extras"
					],
					"operation": [
						"Extras Export Templates Update"
					]
				}
			}
		},
		{
			"displayName": "File Extension",
			"name": "file_extension",
			"type": "string",
			"default": "",
			"description": "Extension to append to the rendered filename",
			"routing": {
				"send": {
					"property": "file_extension",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Export Templates Update"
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
						"Extras"
					],
					"operation": [
						"Extras Export Templates Update"
					]
				}
			}
		},
		{
			"displayName": "Mime Type",
			"name": "mime_type",
			"type": "string",
			"default": "",
			"description": "Defaults to <code>text/plain</code>",
			"routing": {
				"send": {
					"property": "mime_type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Export Templates Update"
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
						"Extras"
					],
					"operation": [
						"Extras Export Templates Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Template Code",
			"name": "template_code",
			"type": "string",
			"default": "",
			"description": "The list of objects being exported is passed as a context variable named <code>queryset</code>.",
			"routing": {
				"send": {
					"property": "template_code",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Export Templates Update"
					]
				}
			}
		},
		{
			"displayName": "Template Language",
			"name": "template_language",
			"type": "options",
			"default": "django",
			"options": [
				{
					"name": "Django",
					"value": "django"
				},
				{
					"name": "Jinja 2",
					"value": "jinja2"
				}
			],
			"routing": {
				"send": {
					"property": "template_language",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Export Templates Update"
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
						"Extras"
					],
					"operation": [
						"Extras Export Templates Update"
					]
				}
			}
		},
		{
			"displayName": "GET /extras/graphs/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Graphs List"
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
						"Extras"
					],
					"operation": [
						"Extras Graphs List"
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
						"Extras"
					],
					"operation": [
						"Extras Graphs List"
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
						"Extras"
					],
					"operation": [
						"Extras Graphs List"
					]
				}
			}
		},
		{
			"displayName": "Template Language",
			"name": "template_language",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "template_language",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Graphs List"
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
						"Extras"
					],
					"operation": [
						"Extras Graphs List"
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
						"Extras"
					],
					"operation": [
						"Extras Graphs List"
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
						"Extras"
					],
					"operation": [
						"Extras Graphs List"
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
						"Extras"
					],
					"operation": [
						"Extras Graphs List"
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
						"Extras"
					],
					"operation": [
						"Extras Graphs List"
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
						"Extras"
					],
					"operation": [
						"Extras Graphs List"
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
						"Extras"
					],
					"operation": [
						"Extras Graphs List"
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
						"Extras"
					],
					"operation": [
						"Extras Graphs List"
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
						"Extras"
					],
					"operation": [
						"Extras Graphs List"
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
						"Extras"
					],
					"operation": [
						"Extras Graphs List"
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
						"Extras"
					],
					"operation": [
						"Extras Graphs List"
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
						"Extras"
					],
					"operation": [
						"Extras Graphs List"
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
						"Extras"
					],
					"operation": [
						"Extras Graphs List"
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
						"Extras"
					],
					"operation": [
						"Extras Graphs List"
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
						"Extras"
					],
					"operation": [
						"Extras Graphs List"
					]
				}
			}
		},
		{
			"displayName": "Template Language N",
			"name": "template_language__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "template_language__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Graphs List"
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
						"Extras"
					],
					"operation": [
						"Extras Graphs List"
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
						"Extras"
					],
					"operation": [
						"Extras Graphs List"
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
						"Extras"
					],
					"operation": [
						"Extras Graphs List"
					]
				}
			}
		},
		{
			"displayName": "POST /extras/graphs/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Graphs Create"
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
						"Extras"
					],
					"operation": [
						"Extras Graphs Create"
					]
				}
			}
		},
		{
			"displayName": "Link",
			"name": "link",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "link",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Graphs Create"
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
						"Extras"
					],
					"operation": [
						"Extras Graphs Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source",
			"name": "source",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "source",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Graphs Create"
					]
				}
			}
		},
		{
			"displayName": "Template Language",
			"name": "template_language",
			"type": "options",
			"default": "django",
			"options": [
				{
					"name": "Django",
					"value": "django"
				},
				{
					"name": "Jinja 2",
					"value": "jinja2"
				}
			],
			"routing": {
				"send": {
					"property": "template_language",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Graphs Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "string",
			"default": "",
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
						"Extras"
					],
					"operation": [
						"Extras Graphs Create"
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
						"Extras"
					],
					"operation": [
						"Extras Graphs Create"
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
						"Extras"
					],
					"operation": [
						"Extras Graphs Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /extras/graphs/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Graphs Delete"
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
						"Extras"
					],
					"operation": [
						"Extras Graphs Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /extras/graphs/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Graphs Read"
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
						"Extras"
					],
					"operation": [
						"Extras Graphs Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /extras/graphs/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Graphs Partial Update"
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
						"Extras"
					],
					"operation": [
						"Extras Graphs Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Link",
			"name": "link",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "link",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Graphs Partial Update"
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
						"Extras"
					],
					"operation": [
						"Extras Graphs Partial Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source",
			"name": "source",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "source",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Graphs Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Template Language",
			"name": "template_language",
			"type": "options",
			"default": "django",
			"options": [
				{
					"name": "Django",
					"value": "django"
				},
				{
					"name": "Jinja 2",
					"value": "jinja2"
				}
			],
			"routing": {
				"send": {
					"property": "template_language",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Graphs Partial Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "string",
			"default": "",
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
						"Extras"
					],
					"operation": [
						"Extras Graphs Partial Update"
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
						"Extras"
					],
					"operation": [
						"Extras Graphs Partial Update"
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
						"Extras"
					],
					"operation": [
						"Extras Graphs Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /extras/graphs/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Graphs Update"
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
						"Extras"
					],
					"operation": [
						"Extras Graphs Update"
					]
				}
			}
		},
		{
			"displayName": "Link",
			"name": "link",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "link",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Graphs Update"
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
						"Extras"
					],
					"operation": [
						"Extras Graphs Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source",
			"name": "source",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "source",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Graphs Update"
					]
				}
			}
		},
		{
			"displayName": "Template Language",
			"name": "template_language",
			"type": "options",
			"default": "django",
			"options": [
				{
					"name": "Django",
					"value": "django"
				},
				{
					"name": "Jinja 2",
					"value": "jinja2"
				}
			],
			"routing": {
				"send": {
					"property": "template_language",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Graphs Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "string",
			"default": "",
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
						"Extras"
					],
					"operation": [
						"Extras Graphs Update"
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
						"Extras"
					],
					"operation": [
						"Extras Graphs Update"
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
						"Extras"
					],
					"operation": [
						"Extras Graphs Update"
					]
				}
			}
		},
		{
			"displayName": "GET /extras/image-attachments/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Image Attachments List"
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
						"Extras"
					],
					"operation": [
						"Extras Image Attachments List"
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
						"Extras"
					],
					"operation": [
						"Extras Image Attachments List"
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
						"Extras"
					],
					"operation": [
						"Extras Image Attachments List"
					]
				}
			}
		},
		{
			"displayName": "POST /extras/image-attachments/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Content Type",
			"name": "content_type",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "content_type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Create"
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
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Create"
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
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Create"
					]
				}
			}
		},
		{
			"displayName": "Image",
			"name": "image",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "image",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Image Height",
			"name": "image_height",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "image_height",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Image Width",
			"name": "image_width",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "image_width",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Create"
					]
				}
			}
		},
		{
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
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Object ID",
			"name": "object_id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "object_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Create"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "parent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Create"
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
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /extras/image-attachments/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Delete"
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
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /extras/image-attachments/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Read"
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
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /extras/image-attachments/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Partial Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Content Type",
			"name": "content_type",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "content_type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Partial Update"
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
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Partial Update"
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
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Image",
			"name": "image",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "image",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Partial Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Image Height",
			"name": "image_height",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "image_height",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Partial Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Image Width",
			"name": "image_width",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "image_width",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Partial Update"
					]
				}
			}
		},
		{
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
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Partial Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Object ID",
			"name": "object_id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "object_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "parent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Partial Update"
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
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /extras/image-attachments/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Content Type",
			"name": "content_type",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "content_type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Update"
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
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Update"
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
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Update"
					]
				}
			}
		},
		{
			"displayName": "Image",
			"name": "image",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "image",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Image Height",
			"name": "image_height",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "image_height",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Image Width",
			"name": "image_width",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "image_width",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Update"
					]
				}
			}
		},
		{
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
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Object ID",
			"name": "object_id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "object_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Update"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "parent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Update"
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
						"Extras"
					],
					"operation": [
						"Extras Image Attachments Update"
					]
				}
			}
		},
		{
			"displayName": "GET /extras/object-changes/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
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
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
					]
				}
			}
		},
		{
			"displayName": "User",
			"name": "user",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "user",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
					]
				}
			}
		},
		{
			"displayName": "User Name",
			"name": "user_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "user_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
					]
				}
			}
		},
		{
			"displayName": "Request ID",
			"name": "request_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "request_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "action",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
					]
				}
			}
		},
		{
			"displayName": "Changed Object Type",
			"name": "changed_object_type",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "changed_object_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
					]
				}
			}
		},
		{
			"displayName": "Changed Object ID",
			"name": "changed_object_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "changed_object_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
					]
				}
			}
		},
		{
			"displayName": "Object Repr",
			"name": "object_repr",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "object_repr",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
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
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
					]
				}
			}
		},
		{
			"displayName": "Time",
			"name": "time",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "time",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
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
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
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
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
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
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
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
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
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
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
					]
				}
			}
		},
		{
			"displayName": "User N",
			"name": "user__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "user__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
					]
				}
			}
		},
		{
			"displayName": "User Name N",
			"name": "user_name__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "user_name__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
					]
				}
			}
		},
		{
			"displayName": "User Name Ic",
			"name": "user_name__ic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "user_name__ic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
					]
				}
			}
		},
		{
			"displayName": "User Name Nic",
			"name": "user_name__nic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "user_name__nic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
					]
				}
			}
		},
		{
			"displayName": "User Name Iew",
			"name": "user_name__iew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "user_name__iew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
					]
				}
			}
		},
		{
			"displayName": "User Name Niew",
			"name": "user_name__niew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "user_name__niew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
					]
				}
			}
		},
		{
			"displayName": "User Name Isw",
			"name": "user_name__isw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "user_name__isw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
					]
				}
			}
		},
		{
			"displayName": "User Name Nisw",
			"name": "user_name__nisw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "user_name__nisw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
					]
				}
			}
		},
		{
			"displayName": "User Name Ie",
			"name": "user_name__ie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "user_name__ie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
					]
				}
			}
		},
		{
			"displayName": "User Name Nie",
			"name": "user_name__nie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "user_name__nie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
					]
				}
			}
		},
		{
			"displayName": "Action N",
			"name": "action__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "action__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
					]
				}
			}
		},
		{
			"displayName": "Changed Object Type N",
			"name": "changed_object_type__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "changed_object_type__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
					]
				}
			}
		},
		{
			"displayName": "Changed Object ID N",
			"name": "changed_object_id__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "changed_object_id__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
					]
				}
			}
		},
		{
			"displayName": "Changed Object ID Lte",
			"name": "changed_object_id__lte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "changed_object_id__lte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
					]
				}
			}
		},
		{
			"displayName": "Changed Object ID Lt",
			"name": "changed_object_id__lt",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "changed_object_id__lt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
					]
				}
			}
		},
		{
			"displayName": "Changed Object ID Gte",
			"name": "changed_object_id__gte",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "changed_object_id__gte",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
					]
				}
			}
		},
		{
			"displayName": "Changed Object ID Gt",
			"name": "changed_object_id__gt",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "changed_object_id__gt",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
					]
				}
			}
		},
		{
			"displayName": "Object Repr N",
			"name": "object_repr__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "object_repr__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
					]
				}
			}
		},
		{
			"displayName": "Object Repr Ic",
			"name": "object_repr__ic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "object_repr__ic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
					]
				}
			}
		},
		{
			"displayName": "Object Repr Nic",
			"name": "object_repr__nic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "object_repr__nic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
					]
				}
			}
		},
		{
			"displayName": "Object Repr Iew",
			"name": "object_repr__iew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "object_repr__iew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
					]
				}
			}
		},
		{
			"displayName": "Object Repr Niew",
			"name": "object_repr__niew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "object_repr__niew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
					]
				}
			}
		},
		{
			"displayName": "Object Repr Isw",
			"name": "object_repr__isw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "object_repr__isw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
					]
				}
			}
		},
		{
			"displayName": "Object Repr Nisw",
			"name": "object_repr__nisw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "object_repr__nisw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
					]
				}
			}
		},
		{
			"displayName": "Object Repr Ie",
			"name": "object_repr__ie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "object_repr__ie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
					]
				}
			}
		},
		{
			"displayName": "Object Repr Nie",
			"name": "object_repr__nie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "object_repr__nie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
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
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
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
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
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
						"Extras"
					],
					"operation": [
						"Extras Object Changes List"
					]
				}
			}
		},
		{
			"displayName": "GET /extras/object-changes/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Object Changes Read"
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
						"Extras"
					],
					"operation": [
						"Extras Object Changes Read"
					]
				}
			}
		},
		{
			"displayName": "GET /extras/reports/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Reports List"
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
						"Extras"
					],
					"operation": [
						"Extras Reports List"
					]
				}
			}
		},
		{
			"displayName": "GET /extras/reports/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Reports Read"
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
						"Extras"
					],
					"operation": [
						"Extras Reports Read"
					]
				}
			}
		},
		{
			"displayName": "POST /extras/reports/{id}/run/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Reports Run"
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
						"Extras"
					],
					"operation": [
						"Extras Reports Run"
					]
				}
			}
		},
		{
			"displayName": "GET /extras/scripts/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Scripts List"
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
						"Extras"
					],
					"operation": [
						"Extras Scripts List"
					]
				}
			}
		},
		{
			"displayName": "GET /extras/scripts/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Scripts Read"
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
						"Extras"
					],
					"operation": [
						"Extras Scripts Read"
					]
				}
			}
		},
		{
			"displayName": "GET /extras/tags/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Tags List"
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
						"Extras"
					],
					"operation": [
						"Extras Tags List"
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
						"Extras"
					],
					"operation": [
						"Extras Tags List"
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
						"Extras"
					],
					"operation": [
						"Extras Tags List"
					]
				}
			}
		},
		{
			"displayName": "Color",
			"name": "color",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "color",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Tags List"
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
						"Extras"
					],
					"operation": [
						"Extras Tags List"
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
						"Extras"
					],
					"operation": [
						"Extras Tags List"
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
						"Extras"
					],
					"operation": [
						"Extras Tags List"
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
						"Extras"
					],
					"operation": [
						"Extras Tags List"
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
						"Extras"
					],
					"operation": [
						"Extras Tags List"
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
						"Extras"
					],
					"operation": [
						"Extras Tags List"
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
						"Extras"
					],
					"operation": [
						"Extras Tags List"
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
						"Extras"
					],
					"operation": [
						"Extras Tags List"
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
						"Extras"
					],
					"operation": [
						"Extras Tags List"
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
						"Extras"
					],
					"operation": [
						"Extras Tags List"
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
						"Extras"
					],
					"operation": [
						"Extras Tags List"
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
						"Extras"
					],
					"operation": [
						"Extras Tags List"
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
						"Extras"
					],
					"operation": [
						"Extras Tags List"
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
						"Extras"
					],
					"operation": [
						"Extras Tags List"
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
						"Extras"
					],
					"operation": [
						"Extras Tags List"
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
						"Extras"
					],
					"operation": [
						"Extras Tags List"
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
						"Extras"
					],
					"operation": [
						"Extras Tags List"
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
						"Extras"
					],
					"operation": [
						"Extras Tags List"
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
						"Extras"
					],
					"operation": [
						"Extras Tags List"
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
						"Extras"
					],
					"operation": [
						"Extras Tags List"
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
						"Extras"
					],
					"operation": [
						"Extras Tags List"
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
						"Extras"
					],
					"operation": [
						"Extras Tags List"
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
						"Extras"
					],
					"operation": [
						"Extras Tags List"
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
						"Extras"
					],
					"operation": [
						"Extras Tags List"
					]
				}
			}
		},
		{
			"displayName": "Color N",
			"name": "color__n",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "color__n",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Tags List"
					]
				}
			}
		},
		{
			"displayName": "Color Ic",
			"name": "color__ic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "color__ic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Tags List"
					]
				}
			}
		},
		{
			"displayName": "Color Nic",
			"name": "color__nic",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "color__nic",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Tags List"
					]
				}
			}
		},
		{
			"displayName": "Color Iew",
			"name": "color__iew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "color__iew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Tags List"
					]
				}
			}
		},
		{
			"displayName": "Color Niew",
			"name": "color__niew",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "color__niew",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Tags List"
					]
				}
			}
		},
		{
			"displayName": "Color Isw",
			"name": "color__isw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "color__isw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Tags List"
					]
				}
			}
		},
		{
			"displayName": "Color Nisw",
			"name": "color__nisw",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "color__nisw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Tags List"
					]
				}
			}
		},
		{
			"displayName": "Color Ie",
			"name": "color__ie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "color__ie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Tags List"
					]
				}
			}
		},
		{
			"displayName": "Color Nie",
			"name": "color__nie",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "color__nie",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Tags List"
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
						"Extras"
					],
					"operation": [
						"Extras Tags List"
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
						"Extras"
					],
					"operation": [
						"Extras Tags List"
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
						"Extras"
					],
					"operation": [
						"Extras Tags List"
					]
				}
			}
		},
		{
			"displayName": "POST /extras/tags/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Tags Create"
					]
				}
			}
		},
		{
			"displayName": "Color",
			"name": "color",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "color",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Tags Create"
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
						"Extras"
					],
					"operation": [
						"Extras Tags Create"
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
						"Extras"
					],
					"operation": [
						"Extras Tags Create"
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
						"Extras"
					],
					"operation": [
						"Extras Tags Create"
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
						"Extras"
					],
					"operation": [
						"Extras Tags Create"
					]
				}
			}
		},
		{
			"displayName": "Tagged Items",
			"name": "tagged_items",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "tagged_items",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Tags Create"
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
						"Extras"
					],
					"operation": [
						"Extras Tags Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /extras/tags/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Tags Delete"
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
						"Extras"
					],
					"operation": [
						"Extras Tags Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /extras/tags/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Tags Read"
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
						"Extras"
					],
					"operation": [
						"Extras Tags Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /extras/tags/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Tags Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Color",
			"name": "color",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "color",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Tags Partial Update"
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
						"Extras"
					],
					"operation": [
						"Extras Tags Partial Update"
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
						"Extras"
					],
					"operation": [
						"Extras Tags Partial Update"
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
						"Extras"
					],
					"operation": [
						"Extras Tags Partial Update"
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
						"Extras"
					],
					"operation": [
						"Extras Tags Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Tagged Items",
			"name": "tagged_items",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "tagged_items",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Tags Partial Update"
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
						"Extras"
					],
					"operation": [
						"Extras Tags Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /extras/tags/{id}/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Tags Update"
					]
				}
			}
		},
		{
			"displayName": "Color",
			"name": "color",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "color",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Tags Update"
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
						"Extras"
					],
					"operation": [
						"Extras Tags Update"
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
						"Extras"
					],
					"operation": [
						"Extras Tags Update"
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
						"Extras"
					],
					"operation": [
						"Extras Tags Update"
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
						"Extras"
					],
					"operation": [
						"Extras Tags Update"
					]
				}
			}
		},
		{
			"displayName": "Tagged Items",
			"name": "tagged_items",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "tagged_items",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Extras"
					],
					"operation": [
						"Extras Tags Update"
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
						"Extras"
					],
					"operation": [
						"Extras Tags Update"
					]
				}
			}
		},
];
