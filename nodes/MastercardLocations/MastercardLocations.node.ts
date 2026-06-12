import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { atmCountriesDescription } from './resources/atm-countries';
import { merchantCategoriesDescription } from './resources/merchant-categories';

export class MastercardLocations implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Mastercard Locations',
                name: 'N8nDevMastercardLocations',
                icon: { light: 'file:./mastercard-locations.svg', dark: 'file:./mastercard-locations.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Locations API accesses MasterCard\'s ATM and Merchant location database.',
                defaults: { name: 'Mastercard Locations' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevMastercardLocationsApi',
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
					"name": "ATM Countries",
					"value": "ATM Countries",
					"description": ""
				},
				{
					"name": "Merchant Categories",
					"value": "Merchant Categories",
					"description": ""
				}
			],
			"default": ""
		},
		...atmCountriesDescription,
		...merchantCategoriesDescription
                ],
        };
}
