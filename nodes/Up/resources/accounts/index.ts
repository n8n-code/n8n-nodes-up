import type { INodeProperties } from 'n8n-workflow';

export const accountsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					]
				}
			},
			"options": [
				{
					"name": "GET Accounts",
					"value": "GET Accounts",
					"action": "List accounts",
					"description": "Retrieve a paginated list of all accounts for the currently\nauthenticated user. The returned list is paginated and can be scrolled\nby following the `prev` and `next` links where present.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/accounts"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /accounts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"GET Accounts"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "page%5Bsize%5D",
			"description": "The number of records to return in each page.\n",
			"default": 30,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page[size]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"GET Accounts"
					]
				}
			}
		},
		{
			"displayName": "Filter Account Type",
			"name": "filter%5BaccountType%5D",
			"description": "The type of account for which to return records. This\ncan be used to filter Savers from spending accounts.\n",
			"default": "SAVER",
			"type": "options",
			"options": [
				{
					"name": "SAVER",
					"value": "SAVER"
				},
				{
					"name": "TRANSACTIONAL",
					"value": "TRANSACTIONAL"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "filter[accountType]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"GET Accounts"
					]
				}
			}
		},
		{
			"displayName": "Filter Ownership Type",
			"name": "filter%5BownershipType%5D",
			"description": "The account ownership structure for which to return\nrecords. This can be used to filter 2Up accounts from Up\naccounts.\n",
			"default": "INDIVIDUAL",
			"type": "options",
			"options": [
				{
					"name": "INDIVIDUAL",
					"value": "INDIVIDUAL"
				},
				{
					"name": "JOINT",
					"value": "JOINT"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "filter[ownershipType]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"GET Accounts"
					]
				}
			}
		},
		{
			"displayName": "Bearer Token",
			"name": "security_bearer_auth",
			"type": "string",
			"default": "",
			"description": "HTTP bearer authentication for bearer_auth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Bearer ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Accounts"
					],
					"operation": [
						"GET Accounts"
					]
				}
			}
		},
];
