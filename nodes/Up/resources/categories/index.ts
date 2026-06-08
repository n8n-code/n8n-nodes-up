import type { INodeProperties } from 'n8n-workflow';

export const categoriesDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					]
				}
			},
			"options": [
				{
					"name": "GET Categories",
					"value": "GET Categories",
					"action": "List categories",
					"description": "Retrieve a list of all categories and their ancestry. The returned list\nis not paginated.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/categories"
						}
					}
				},
				{
					"name": "PATCH Transactions Relationships Category",
					"value": "PATCH Transactions Relationships Category",
					"action": "Categorize transaction",
					"description": "Updates the category associated with a transaction. Only transactions\nfor which `isCategorizable` is set to true support this operation. The\n`id` is taken from the list exposed on `/categories` and cannot be one of\nthe top-level (parent) categories. To de-categorize a transaction, set\nthe entire `data` key to `null`. An HTTP `204` is returned on success.\nThe associated category, along with its request URL is also exposed via\nthe `category` relationship on the transaction resource returned from\n`/transactions/{id}`.\n",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/transactions/{{$parameter[\"transactionId\"]}}/relationships/category"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /categories",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"GET Categories"
					]
				}
			}
		},
		{
			"displayName": "Filter Parent",
			"name": "filter%5Bparent%5D",
			"description": "The unique identifier of a parent category for which to\nreturn only its children. Providing an invalid category\nidentifier results in a `404` response.\n",
			"default": "good-life",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter[parent]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"GET Categories"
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
						"Categories"
					],
					"operation": [
						"GET Categories"
					]
				}
			}
		},
		{
			"displayName": "PATCH /transactions/{transactionId}/relationships/category",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"PATCH Transactions Relationships Category"
					]
				}
			}
		},
		{
			"displayName": "Transaction Id",
			"name": "transactionId",
			"required": true,
			"description": "The unique identifier for the transaction.\n",
			"default": "a572c7c3-b637-433c-a4ce-c0be5dcb0a5a",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"PATCH Transactions Relationships Category"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Data",
			"name": "data",
			"type": "json",
			"default": "{}",
			"description": "Uniquely identifies a category in the API.\n",
			"routing": {
				"send": {
					"property": "data",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"PATCH Transactions Relationships Category"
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
						"Categories"
					],
					"operation": [
						"PATCH Transactions Relationships Category"
					]
				}
			}
		},
];
