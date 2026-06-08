import type { INodeProperties } from 'n8n-workflow';

export const transactionsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Transactions"
					]
				}
			},
			"options": [
				{
					"name": "GET Accounts Transactions",
					"value": "GET Accounts Transactions",
					"action": "List transactions by account",
					"description": "Retrieve a list of all transactions for a specific account. The returned\nlist is [paginated](#pagination) and can be scrolled by following the\n`next` and `prev` links where present. To narrow the results to a\nspecific date range pass one or both of `filter[since]` and\n`filter[until]` in the query string. These filter parameters\n**should not** be used for pagination. Results are ordered newest first\nto oldest last.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/accounts/{{$parameter[\"accountId\"]}}/transactions"
						}
					}
				},
				{
					"name": "GET Transactions",
					"value": "GET Transactions",
					"action": "List transactions",
					"description": "Retrieve a list of all transactions across all accounts for the currently\nauthenticated user. The returned list is [paginated](#pagination) and can\nbe scrolled by following the `next` and `prev` links where present. To\nnarrow the results to a specific date range pass one or both of\n`filter[since]` and `filter[until]` in the query string. These filter\nparameters **should not** be used for pagination. Results are ordered\nnewest first to oldest last.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/transactions"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /accounts/{accountId}/transactions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Transactions"
					],
					"operation": [
						"GET Accounts Transactions"
					]
				}
			}
		},
		{
			"displayName": "Account Id",
			"name": "accountId",
			"required": true,
			"description": "The unique identifier for the account.\n",
			"default": "b5544658-4bbd-4eb1-8f63-a9909e0f564b",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Transactions"
					],
					"operation": [
						"GET Accounts Transactions"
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
						"Transactions"
					],
					"operation": [
						"GET Accounts Transactions"
					]
				}
			}
		},
		{
			"displayName": "Filter Status",
			"name": "filter%5Bstatus%5D",
			"description": "The transaction status for which to return records. This\ncan be used to filter `HELD` transactions from those\nthat are `SETTLED`.\n",
			"default": "HELD",
			"type": "options",
			"options": [
				{
					"name": "HELD",
					"value": "HELD"
				},
				{
					"name": "SETTLED",
					"value": "SETTLED"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "filter[status]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Transactions"
					],
					"operation": [
						"GET Accounts Transactions"
					]
				}
			}
		},
		{
			"displayName": "Filter Since",
			"name": "filter%5Bsince%5D",
			"description": "The start date-time from which to return records,\nformatted according to rfc-3339. Not to be used for\npagination purposes.\n",
			"default": "2020-01-01T01:02:03+10:00",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter[since]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Transactions"
					],
					"operation": [
						"GET Accounts Transactions"
					]
				}
			}
		},
		{
			"displayName": "Filter Until",
			"name": "filter%5Buntil%5D",
			"description": "The end date-time up to which to return records,\nformatted according to rfc-3339. Not to be used for\npagination purposes.\n",
			"default": "2020-02-01T01:02:03+10:00",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter[until]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Transactions"
					],
					"operation": [
						"GET Accounts Transactions"
					]
				}
			}
		},
		{
			"displayName": "Filter Category",
			"name": "filter%5Bcategory%5D",
			"description": "The category identifier for which to filter transactions.\nBoth parent and child categories can be filtered through\nthis parameter. Providing an invalid category identifier\nresults in a `404` response.\n",
			"default": "good-life",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter[category]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Transactions"
					],
					"operation": [
						"GET Accounts Transactions"
					]
				}
			}
		},
		{
			"displayName": "Filter Tag",
			"name": "filter%5Btag%5D",
			"description": "A transaction tag to filter for which to return records.\nIf the tag does not exist, zero records are returned and\na success response is given.\n",
			"default": "Holiday",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter[tag]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Transactions"
					],
					"operation": [
						"GET Accounts Transactions"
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
						"Transactions"
					],
					"operation": [
						"GET Accounts Transactions"
					]
				}
			}
		},
		{
			"displayName": "GET /transactions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Transactions"
					],
					"operation": [
						"GET Transactions"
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
						"Transactions"
					],
					"operation": [
						"GET Transactions"
					]
				}
			}
		},
		{
			"displayName": "Filter Status",
			"name": "filter%5Bstatus%5D",
			"description": "The transaction status for which to return records. This\ncan be used to filter `HELD` transactions from those\nthat are `SETTLED`.\n",
			"default": "HELD",
			"type": "options",
			"options": [
				{
					"name": "HELD",
					"value": "HELD"
				},
				{
					"name": "SETTLED",
					"value": "SETTLED"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "filter[status]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Transactions"
					],
					"operation": [
						"GET Transactions"
					]
				}
			}
		},
		{
			"displayName": "Filter Since",
			"name": "filter%5Bsince%5D",
			"description": "The start date-time from which to return records,\nformatted according to rfc-3339. Not to be used for\npagination purposes.\n",
			"default": "2020-01-01T01:02:03+10:00",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter[since]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Transactions"
					],
					"operation": [
						"GET Transactions"
					]
				}
			}
		},
		{
			"displayName": "Filter Until",
			"name": "filter%5Buntil%5D",
			"description": "The end date-time up to which to return records,\nformatted according to rfc-3339. Not to be used for\npagination purposes.\n",
			"default": "2020-02-01T01:02:03+10:00",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter[until]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Transactions"
					],
					"operation": [
						"GET Transactions"
					]
				}
			}
		},
		{
			"displayName": "Filter Category",
			"name": "filter%5Bcategory%5D",
			"description": "The category identifier for which to filter transactions.\nBoth parent and child categories can be filtered through\nthis parameter. Providing an invalid category identifier\nresults in a `404` response.\n",
			"default": "good-life",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter[category]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Transactions"
					],
					"operation": [
						"GET Transactions"
					]
				}
			}
		},
		{
			"displayName": "Filter Tag",
			"name": "filter%5Btag%5D",
			"description": "A transaction tag to filter for which to return records.\nIf the tag does not exist, zero records are returned and\na success response is given.\n",
			"default": "Holiday",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter[tag]",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Transactions"
					],
					"operation": [
						"GET Transactions"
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
						"Transactions"
					],
					"operation": [
						"GET Transactions"
					]
				}
			}
		},
];
