import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { accountsDescription } from './resources/accounts';
import { categoriesDescription } from './resources/categories';
import { tagsDescription } from './resources/tags';
import { transactionsDescription } from './resources/transactions';
import { utilityEndpointsDescription } from './resources/utility-endpoints';
import { webhooksDescription } from './resources/webhooks';

export class Up implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'up',
		name: 'N8nDevUp',
		icon: { light: 'file:./up.svg', dark: 'file:./up.dark.svg' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Up API gives you programmatic access to your balances and',
		defaults: { name: 'up' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevUpApi',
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
					"name": "Accounts",
					"value": "Accounts",
					"description": "Accounts represent the underlying store used to track balances\nand the transactions that have occurred to modify those balances\nover time. Up currently has two types of account: `SAVER`—used to\nearn interest and to hit savings goals, and `TRANSACTIONAL`—used\nfor everyday spending.\n"
				},
				{
					"name": "Categories",
					"value": "Categories",
					"description": "Categories enable understanding where your money goes by driving\npowerful insights in Up. All categories in Up are pre-defined\nand are automatically assigned to new purchases in most cases. A\nparent-child relationship is used to represent categories,\nhowever parent categories cannot be directly assigned to\ntransactions.\n"
				},
				{
					"name": "Tags",
					"value": "Tags",
					"description": "Tags are custom labels that can be associated with transactions\non Up. Within the Up application, tags provide additional insight\ninto spending. For example, you could have a \"Take Away\" tag that\nyou apply to purchases from food delivery services. The Up API\nallows you to manage the tags associated with transactions. Each\ntransaction may have up to 6 tags.\n\nTags are identified by their labels, which are unique strings,\nso the tag \"Holiday\" has also the `id` `\"Holiday\"`.\n"
				},
				{
					"name": "Transactions",
					"value": "Transactions",
					"description": "Transactions represent the movement of money into and out of an\naccount. They have many characteristics that vary depending on\nthe kind of transaction. Transactions may be temporarily `HELD`\n(pending) or `SETTLED`, typically depending on which payment\nmethod was used at the point of sale.\n"
				},
				{
					"name": "Utility Endpoints",
					"value": "Utility Endpoints",
					"description": "Some endpoints exist not to expose data, but to test the API\nitself. Currently there is only one endpoint in this group: ping!\n"
				},
				{
					"name": "Webhooks",
					"value": "Webhooks",
					"description": "Webhooks provide a mechanism for a configured URL to receive\nevents when transaction activity occurs on Up. You can think of\nwebhooks as being like push notifications for your server-side\napplication.\n"
				}
			],
			"default": ""
		},
		...accountsDescription,
		...categoriesDescription,
		...tagsDescription,
		...transactionsDescription,
		...utilityEndpointsDescription,
		...webhooksDescription
		],
	};
}
