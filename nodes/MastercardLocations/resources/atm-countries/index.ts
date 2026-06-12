import type { INodeProperties } from 'n8n-workflow';

export const atmCountriesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"ATM Countries"
					]
				}
			},
			"options": [
				{
					"name": "GET Atms v1 Country",
					"value": "GET Atms v1 Country",
					"action": "Returns countries with valid ATM locations.",
					"description": "Returns countries with valid ATM locations.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/atms/v1/country"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /atms/v1/country",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"ATM Countries"
					],
					"operation": [
						"GET Atms v1 Country"
					]
				}
			}
		},
];
