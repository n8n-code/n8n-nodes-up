import type { INodeProperties } from 'n8n-workflow';

export const utilityEndpointsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Utility Endpoints"
					]
				}
			},
			"options": [
				{
					"name": "GET Util Ping",
					"value": "GET Util Ping",
					"action": "Ping",
					"description": "Make a basic ping request to the API. This is useful to verify that\nauthentication is functioning correctly. On authentication success an\nHTTP `200` status is returned. On failure an HTTP `401` error response\nis returned.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/util/ping"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /util/ping",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Utility Endpoints"
					],
					"operation": [
						"GET Util Ping"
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
						"Utility Endpoints"
					],
					"operation": [
						"GET Util Ping"
					]
				}
			}
		},
];
