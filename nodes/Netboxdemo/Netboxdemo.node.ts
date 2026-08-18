import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { circuitsDescription } from './resources/circuits';
import { dcimDescription } from './resources/dcim';
import { extrasDescription } from './resources/extras';
import { ipamDescription } from './resources/ipam';
import { secretsDescription } from './resources/secrets';
import { tenancyDescription } from './resources/tenancy';
import { virtualizationDescription } from './resources/virtualization';

export class Netboxdemo implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Netboxdemo',
                name: 'N8nDevNetboxdemo',
                icon: { light: 'file:./netboxdemo.svg', dark: 'file:./netboxdemo.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'NetBox API access interface',
                defaults: { name: 'Netboxdemo' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevNetboxdemoApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Circuits",
					"value": "Circuits",
					"description": ""
				},
				{
					"name": "Dcim",
					"value": "Dcim",
					"description": ""
				},
				{
					"name": "Extras",
					"value": "Extras",
					"description": ""
				},
				{
					"name": "Ipam",
					"value": "Ipam",
					"description": ""
				},
				{
					"name": "Secrets",
					"value": "Secrets",
					"description": ""
				},
				{
					"name": "Tenancy",
					"value": "Tenancy",
					"description": ""
				},
				{
					"name": "Virtualization",
					"value": "Virtualization",
					"description": ""
				}
			],
			"default": ""
		},
		...circuitsDescription,
		...dcimDescription,
		...extrasDescription,
		...ipamDescription,
		...secretsDescription,
		...tenancyDescription,
		...virtualizationDescription
                ],
        };
}
