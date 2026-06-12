import type { INodeProperties } from 'n8n-workflow';

export const merchantCategoriesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Merchant Categories"
					]
				}
			},
			"options": [
				{
					"name": "GET Merchants v1 Category",
					"value": "GET Merchants v1 Category",
					"action": "Returns a list of all merchant categories for contactless and cash back merchants (example:  Airline, Retail, etc.).\n",
					"description": "Returns a list of all merchant categories for contactless and cash back merchants (example:  Airline, Retail, etc.).\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/merchants/v1/category"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /merchants/v1/category",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Merchant Categories"
					],
					"operation": [
						"GET Merchants v1 Category"
					]
				}
			}
		},
];
