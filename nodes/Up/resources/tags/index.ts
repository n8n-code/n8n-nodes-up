import type { INodeProperties } from 'n8n-workflow';

export const tagsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Tags"
					]
				}
			},
			"options": [
				{
					"name": "GET Tags",
					"value": "GET Tags",
					"action": "List tags",
					"description": "Retrieve a list of all tags currently in use. The returned list is\n[paginated](#pagination) and can be scrolled by following the `next`\nand `prev` links where present. Results are ordered lexicographically.\nThe `transactions` relationship for each tag exposes a link\nto get the transactions with the given tag.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/tags"
						}
					}
				},
				{
					"name": "DELETE Transactions Relationships Tags",
					"value": "DELETE Transactions Relationships Tags",
					"action": "Remove tags from transaction",
					"description": "Disassociates one or more tags from a specific transaction. Tags that are\nnot associated are silently ignored. An HTTP `204` is returned on\nsuccess. The associated tags, along with this request URL, are also\nexposed via the `tags` relationship on the transaction resource returned\nfrom `/transactions/{id}`.\n",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/transactions/{{$parameter[\"transactionId\"]}}/relationships/tags"
						}
					}
				},
				{
					"name": "POST Transactions Relationships Tags",
					"value": "POST Transactions Relationships Tags",
					"action": "Add tags to transaction",
					"description": "Associates one or more tags with a specific transaction. No more than 6\ntags may be present on any single transaction. Duplicate tags are\nsilently ignored. An HTTP `204` is returned on success. The associated\ntags, along with this request URL, are also exposed via the `tags`\nrelationship on the transaction resource returned from\n`/transactions/{id}`.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/transactions/{{$parameter[\"transactionId\"]}}/relationships/tags"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /tags",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tags"
					],
					"operation": [
						"GET Tags"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "page%5Bsize%5D",
			"description": "The number of records to return in each page.\n",
			"default": 50,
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
						"Tags"
					],
					"operation": [
						"GET Tags"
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
						"Tags"
					],
					"operation": [
						"GET Tags"
					]
				}
			}
		},
		{
			"displayName": "DELETE /transactions/{transactionId}/relationships/tags",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tags"
					],
					"operation": [
						"DELETE Transactions Relationships Tags"
					]
				}
			}
		},
		{
			"displayName": "Transaction Id",
			"name": "transactionId",
			"required": true,
			"description": "The unique identifier for the transaction.\n",
			"default": "c3feb4ba-829c-4482-b882-1b9bd23da82d",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Tags"
					],
					"operation": [
						"DELETE Transactions Relationships Tags"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Data",
			"name": "data",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "The tags to add to or remove from the transaction.\n",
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
						"Tags"
					],
					"operation": [
						"DELETE Transactions Relationships Tags"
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
						"Tags"
					],
					"operation": [
						"DELETE Transactions Relationships Tags"
					]
				}
			}
		},
		{
			"displayName": "POST /transactions/{transactionId}/relationships/tags",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tags"
					],
					"operation": [
						"POST Transactions Relationships Tags"
					]
				}
			}
		},
		{
			"displayName": "Transaction Id",
			"name": "transactionId",
			"required": true,
			"description": "The unique identifier for the transaction.\n",
			"default": "acde4631-db56-49a6-aea3-4e2311ef1d6a",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Tags"
					],
					"operation": [
						"POST Transactions Relationships Tags"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Data",
			"name": "data",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "The tags to add to or remove from the transaction.\n",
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
						"Tags"
					],
					"operation": [
						"POST Transactions Relationships Tags"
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
						"Tags"
					],
					"operation": [
						"POST Transactions Relationships Tags"
					]
				}
			}
		},
];
