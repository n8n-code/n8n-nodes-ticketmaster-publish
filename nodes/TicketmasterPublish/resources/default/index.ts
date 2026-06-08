import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Publish Attraction",
					"value": "Publish Attraction",
					"action": "Publish an attractions",
					"description": "Since 1.0.0",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/publish/v2/attractions"
						}
					}
				},
				{
					"name": "Patch Attraction",
					"value": "Patch Attraction",
					"action": "Publish a patch on an attraction",
					"description": "Since 1.0.0",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/publish/v2/attractions/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Publish Attraction Videos",
					"value": "Publish Attraction Videos",
					"action": "Publish a video on an attraction",
					"description": "Since 1.0.0",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/publish/v2/attractions/{{$parameter[\"id\"]}}/videos"
						}
					}
				},
				{
					"name": "Publish Entitlements",
					"value": "Publish Entitlements",
					"action": "Publish entitlements on an entity",
					"description": "Since 2.0.0",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/publish/v2/entitlements"
						}
					}
				},
				{
					"name": "Publish Event",
					"value": "Publish Event",
					"action": "Publish an event",
					"description": "Since 1.0.0",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/publish/v2/events"
						}
					}
				},
				{
					"name": "Patch Event",
					"value": "Patch Event",
					"action": "Publish a patch on an event",
					"description": "Since 1.0.0",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/publish/v2/events/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Publish Event Videos",
					"value": "Publish Event Videos",
					"action": "Publish a video on an event",
					"description": "Since 1.0.0",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/publish/v2/events/{{$parameter[\"id\"]}}/videos"
						}
					}
				},
				{
					"name": "Publish Extension",
					"value": "Publish Extension",
					"action": "Publish extension on an entity",
					"description": "Since 1.0.0",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/publish/v2/extensions"
						}
					}
				},
				{
					"name": "Publish Venue",
					"value": "Publish Venue",
					"action": "Publish a venue",
					"description": "Since 1.0.0",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/publish/v2/venues"
						}
					}
				},
				{
					"name": "Patch Venue",
					"value": "Patch Venue",
					"action": "Publish a patch on a venue",
					"description": "Since 1.0.0",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/publish/v2/venues/{{$parameter[\"id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /publish/v2/attractions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Attraction"
					]
				}
			}
		},
		{
			"displayName": "TMPS Correlation Id",
			"name": "TMPS-Correlation-Id",
			"required": true,
			"description": "Unique correlation id to be able to trace the request in our system",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"TMPS-Correlation-Id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Attraction"
					]
				}
			}
		},
		{
			"displayName": "Active",
			"name": "active",
			"type": "boolean",
			"default": false,
			"description": "Indicate if the entity is active, inactive entity won't appear in Discovery API",
			"routing": {
				"send": {
					"property": "active",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Attraction"
					]
				}
			}
		},
		{
			"displayName": "Additional Infos",
			"name": "additionalInfos",
			"type": "json",
			"default": "\"en-us: additionalInfo\"",
			"description": "Additional informations of the entity - multi-lingual fields",
			"routing": {
				"send": {
					"property": "additionalInfos",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Attraction"
					]
				}
			}
		},
		{
			"displayName": "Classifications",
			"name": "classifications",
			"type": "json",
			"default": "[\n  {\n    \"genre\": {},\n    \"primary\": false,\n    \"segment\": {},\n    \"subGenre\": {},\n    \"subType\": {},\n    \"type\": {}\n  }\n]",
			"description": "Attraction's classifications",
			"routing": {
				"send": {
					"property": "classifications",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Attraction"
					]
				}
			}
		},
		{
			"displayName": "Descriptions",
			"name": "descriptions",
			"type": "json",
			"default": "\"en-us: description\"",
			"description": "Descriptions of the entity - multi-lingual fields",
			"routing": {
				"send": {
					"property": "descriptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Attraction"
					]
				}
			}
		},
		{
			"displayName": "Discoverable",
			"name": "discoverable",
			"type": "boolean",
			"default": false,
			"description": "True if the entity is dicoverable in discovery API",
			"routing": {
				"send": {
					"property": "discoverable",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Attraction"
					]
				}
			}
		},
		{
			"displayName": "Images",
			"name": "images",
			"type": "json",
			"default": "[\n  {\n    \"domains\": [\n      null\n    ],\n    \"fallback\": false\n  }\n]",
			"description": "Images of the entity",
			"routing": {
				"send": {
					"property": "images",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Attraction"
					]
				}
			}
		},
		{
			"displayName": "Names",
			"name": "names",
			"type": "json",
			"default": "\"en-us: name\"",
			"description": "Names of the entity - multi-lingual fields",
			"routing": {
				"send": {
					"property": "names",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Attraction"
					]
				}
			}
		},
		{
			"displayName": "References",
			"name": "references",
			"type": "json",
			"default": "\"sourceName: id\"",
			"description": "References of this entity in an other system. Reference is the exact same entity",
			"routing": {
				"send": {
					"property": "references",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Attraction"
					]
				}
			}
		},
		{
			"displayName": "Relationships",
			"name": "relationships",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Relationships on the entity, like if the entity is a duplicate of another one",
			"routing": {
				"send": {
					"property": "relationships",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Attraction"
					]
				}
			}
		},
		{
			"displayName": "Source",
			"name": "source",
			"type": "json",
			"default": "{}",
			"description": "Source",
			"routing": {
				"send": {
					"property": "source",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Attraction"
					]
				}
			}
		},
		{
			"displayName": "Test",
			"name": "test",
			"type": "boolean",
			"default": false,
			"description": "Indicate if this is a test entity, by default test entities won't appear in discovery API",
			"routing": {
				"send": {
					"property": "test",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Attraction"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "event",
			"description": "Type of the entity",
			"options": [
				{
					"name": "Event",
					"value": "event"
				},
				{
					"name": "Venue",
					"value": "venue"
				},
				{
					"name": "Attraction",
					"value": "attraction"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Attraction"
					]
				}
			}
		},
		{
			"displayName": "Url",
			"name": "url",
			"type": "string",
			"default": "",
			"description": "URL of a web site detail page of the entity",
			"routing": {
				"send": {
					"property": "url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Attraction"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "version",
			"type": "number",
			"default": 0,
			"description": "Version of the entity. Version is to avoid updated an entity with an older version",
			"routing": {
				"send": {
					"property": "version",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Attraction"
					]
				}
			}
		},
		{
			"displayName": "PATCH /publish/v2/attractions/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Patch Attraction"
					]
				}
			}
		},
		{
			"displayName": "Id",
			"name": "id",
			"required": true,
			"description": "ID of the attraction the patch will be applied",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Patch Attraction"
					]
				}
			}
		},
		{
			"displayName": "TMPS Correlation Id",
			"name": "TMPS-Correlation-Id",
			"required": true,
			"description": "Unique correlation id to be able to trace the request in our system",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"TMPS-Correlation-Id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Patch Attraction"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Changes",
			"name": "changes",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "List of changes to apply to the related entity",
			"routing": {
				"send": {
					"property": "changes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Patch Attraction"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Related Entity Id",
			"name": "relatedEntityId",
			"type": "string",
			"default": "",
			"description": "Id of the entity to apply the augmentation data.",
			"routing": {
				"send": {
					"property": "relatedEntityId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Patch Attraction"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Related Entity Type",
			"name": "relatedEntityType",
			"type": "options",
			"default": "event",
			"description": "The type of the entity to apply the augmentation data.",
			"options": [
				{
					"name": "Event",
					"value": "event"
				},
				{
					"name": "Attraction",
					"value": "attraction"
				},
				{
					"name": "Venue",
					"value": "venue"
				}
			],
			"routing": {
				"send": {
					"property": "relatedEntityType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Patch Attraction"
					]
				}
			}
		},
		{
			"displayName": "Score",
			"name": "score",
			"type": "number",
			"default": 0,
			"description": "The confidence (%) level of the accuracy of this augmention data. 100 is the better",
			"routing": {
				"send": {
					"property": "score",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Patch Attraction"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source",
			"name": "source",
			"type": "string",
			"default": "",
			"description": "The source where the augementation data came from",
			"routing": {
				"send": {
					"property": "source",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Patch Attraction"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Version Number",
			"name": "versionNumber",
			"type": "number",
			"default": 0,
			"description": "Vesion of this augmentation data. This field is to avoid updating entity with old data. ",
			"routing": {
				"send": {
					"property": "versionNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Patch Attraction"
					]
				}
			}
		},
		{
			"displayName": "POST /publish/v2/attractions/{id}/videos",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Attraction Videos"
					]
				}
			}
		},
		{
			"displayName": "Id",
			"name": "id",
			"required": true,
			"description": "ID of the attraction the video is linked to",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Attraction Videos"
					]
				}
			}
		},
		{
			"displayName": "TMPS Correlation Id",
			"name": "TMPS-Correlation-Id",
			"required": true,
			"description": "Unique correlation id to be able to trace the request in our system",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"TMPS-Correlation-Id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Attraction Videos"
					]
				}
			}
		},
		{
			"displayName": "Embed Url",
			"name": "embedUrl",
			"type": "string",
			"default": "",
			"description": "The url of the embeded video",
			"routing": {
				"send": {
					"property": "embedUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Attraction Videos"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Licensing Information",
			"name": "licensingInformation",
			"type": "json",
			"default": "{\n  \"regionRestriction\": {\n    \"allowed\": [\n      null\n    ]\n  }\n}",
			"description": "This class defines an entitlement data on the Publish API",
			"routing": {
				"send": {
					"property": "licensingInformation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Attraction Videos"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source",
			"name": "source",
			"type": "json",
			"default": "{}",
			"description": "Source",
			"routing": {
				"send": {
					"property": "source",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Attraction Videos"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Url",
			"name": "url",
			"type": "string",
			"default": "",
			"description": "The url of the video",
			"routing": {
				"send": {
					"property": "url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Attraction Videos"
					]
				}
			}
		},
		{
			"displayName": "POST /publish/v2/entitlements",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Entitlements"
					]
				}
			}
		},
		{
			"displayName": "TMPS Correlation Id",
			"name": "TMPS-Correlation-Id",
			"required": true,
			"description": "Unique correlation id to be able to trace the request in our system",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"TMPS-Correlation-Id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Entitlements"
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
			"description": "The actual entitlements information to add to the entity",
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
						"Default"
					],
					"operation": [
						"Publish Entitlements"
					]
				}
			}
		},
		{
			"displayName": "Related Entity Id",
			"name": "relatedEntityId",
			"type": "string",
			"default": "",
			"description": "Id of the entity to add this extionsion to. If the relatedEntityId is Null, a relatedEntitySource MUST be provided",
			"routing": {
				"send": {
					"property": "relatedEntityId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Entitlements"
					]
				}
			}
		},
		{
			"displayName": "Related Entity Source",
			"name": "relatedEntitySource",
			"type": "json",
			"default": "{}",
			"description": "Source",
			"routing": {
				"send": {
					"property": "relatedEntitySource",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Entitlements"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Related Entity Type",
			"name": "relatedEntityType",
			"type": "options",
			"default": "event",
			"description": "The type of the entity to add this entitlement to",
			"options": [
				{
					"name": "Event",
					"value": "event"
				},
				{
					"name": "Venue",
					"value": "venue"
				},
				{
					"name": "Attraction",
					"value": "attraction"
				}
			],
			"routing": {
				"send": {
					"property": "relatedEntityType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Entitlements"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source",
			"name": "source",
			"type": "options",
			"default": "ticketmaster",
			"description": "Source of the extension, where it came from",
			"options": [
				{
					"name": "Ticketmaster",
					"value": "ticketmaster"
				}
			],
			"routing": {
				"send": {
					"property": "source",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Entitlements"
					]
				}
			}
		},
		{
			"displayName": "Version Number",
			"name": "versionNumber",
			"type": "number",
			"default": 0,
			"description": "Version of the entitlements. Version is to prevent to override an entitlements with an older one",
			"routing": {
				"send": {
					"property": "versionNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Entitlements"
					]
				}
			}
		},
		{
			"displayName": "POST /publish/v2/events",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event"
					]
				}
			}
		},
		{
			"displayName": "TMPS Correlation Id",
			"name": "TMPS-Correlation-Id",
			"required": true,
			"description": "Unique correlation id to be able to trace the request in our system",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"TMPS-Correlation-Id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event"
					]
				}
			}
		},
		{
			"displayName": "Active",
			"name": "active",
			"type": "boolean",
			"default": false,
			"description": "Indicate if the entity is active, inactive entity won't appear in Discovery API",
			"routing": {
				"send": {
					"property": "active",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event"
					]
				}
			}
		},
		{
			"displayName": "Additional Infos",
			"name": "additionalInfos",
			"type": "json",
			"default": "\"en-us: additionalInfo\"",
			"description": "Additional informations of the entity - multi-lingual fields",
			"routing": {
				"send": {
					"property": "additionalInfos",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event"
					]
				}
			}
		},
		{
			"displayName": "Attractions",
			"name": "attractions",
			"type": "json",
			"default": "[\n  {\n    \"active\": false,\n    \"additionalInfos\": \"en-us: additionalInfo\",\n    \"classifications\": [\n      {\n        \"genre\": {},\n        \"primary\": false,\n        \"segment\": {},\n        \"subGenre\": {},\n        \"subType\": {},\n        \"type\": {}\n      }\n    ],\n    \"descriptions\": \"en-us: description\",\n    \"discoverable\": false,\n    \"images\": [\n      {\n        \"domains\": [\n          null\n        ],\n        \"fallback\": false\n      }\n    ],\n    \"names\": \"en-us: name\",\n    \"references\": \"sourceName: id\",\n    \"relationships\": [\n      null\n    ],\n    \"source\": {},\n    \"test\": false\n  }\n]",
			"description": "Ordered Attraction related to the event",
			"routing": {
				"send": {
					"property": "attractions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event"
					]
				}
			}
		},
		{
			"displayName": "Classifications",
			"name": "classifications",
			"type": "json",
			"default": "[\n  {\n    \"genre\": {},\n    \"primary\": false,\n    \"segment\": {},\n    \"subGenre\": {},\n    \"subType\": {},\n    \"type\": {}\n  }\n]",
			"description": "Event's classifications",
			"routing": {
				"send": {
					"property": "classifications",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event"
					]
				}
			}
		},
		{
			"displayName": "Dates",
			"name": "dates",
			"type": "json",
			"default": "{\n  \"access\": {\n    \"endApproximate\": \"yyyy-MM-ddThh-mm-ssZ\",\n    \"endDateTime\": \"yyyy-MM-ddThh-mm-ssZ\",\n    \"startApproximate\": false,\n    \"startDateTime\": \"yyyy-MM-ddThh-mm-ssZ\"\n  },\n  \"end\": {\n    \"approximate\": false,\n    \"dateTime\": \"yyyy-MM-ddThh-mm-ssZ\",\n    \"localTime\": {\n      \"chronology\": {\n        \"zone\": {\n          \"fixed\": false\n        }\n      },\n      \"fieldTypes\": [\n        {\n          \"durationType\": {},\n          \"rangeDurationType\": {}\n        }\n      ],\n      \"fields\": [\n        {\n          \"durationField\": {\n            \"precise\": false,\n            \"supported\": false,\n            \"type\": {}\n          },\n          \"leapDurationField\": {},\n          \"lenient\": false,\n          \"rangeDurationField\": {},\n          \"supported\": false,\n          \"type\": {}\n        }\n      ],\n      \"values\": [\n        null\n      ]\n    }\n  },\n  \"start\": {\n    \"dateTBA\": false,\n    \"dateTBD\": false,\n    \"dateTime\": \"yyyy-MM-ddThh:mm:ssZ\",\n    \"localDate\": \"yyyy-MM-dd\",\n    \"localTime\": {},\n    \"noSpecificTime\": false,\n    \"timeTBA\": false\n  },\n  \"status\": {}\n}",
			"description": "Event's Dates",
			"routing": {
				"send": {
					"property": "dates",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event"
					]
				}
			}
		},
		{
			"displayName": "Descriptions",
			"name": "descriptions",
			"type": "json",
			"default": "\"en-us: description\"",
			"description": "Descriptions of the entity - multi-lingual fields",
			"routing": {
				"send": {
					"property": "descriptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event"
					]
				}
			}
		},
		{
			"displayName": "Discoverable",
			"name": "discoverable",
			"type": "boolean",
			"default": false,
			"description": "True if the entity is dicoverable in discovery API",
			"routing": {
				"send": {
					"property": "discoverable",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event"
					]
				}
			}
		},
		{
			"displayName": "Distance",
			"name": "distance",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "distance",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event"
					]
				}
			}
		},
		{
			"displayName": "Images",
			"name": "images",
			"type": "json",
			"default": "[\n  {\n    \"domains\": [\n      null\n    ],\n    \"fallback\": false\n  }\n]",
			"description": "Images of the entity",
			"routing": {
				"send": {
					"property": "images",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event"
					]
				}
			}
		},
		{
			"displayName": "Infos",
			"name": "infos",
			"type": "json",
			"default": "\"en-us: info\"",
			"description": "Any information related to the event - multi-lingual fields",
			"routing": {
				"send": {
					"property": "infos",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event"
					]
				}
			}
		},
		{
			"displayName": "Location",
			"name": "location",
			"type": "json",
			"default": "{}",
			"description": "Location",
			"routing": {
				"send": {
					"property": "location",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event"
					]
				}
			}
		},
		{
			"displayName": "Names",
			"name": "names",
			"type": "json",
			"default": "\"en-us: name\"",
			"description": "Names of the entity - multi-lingual fields",
			"routing": {
				"send": {
					"property": "names",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event"
					]
				}
			}
		},
		{
			"displayName": "Place",
			"name": "place",
			"type": "json",
			"default": "{\n  \"address\": {\n    \"line1s\": \"en-us: line1\",\n    \"line2s\": \"en-us:line2\",\n    \"line3s\": \"en-us:line3\"\n  },\n  \"area\": {\n    \"names\": \"en-us: name\"\n  },\n  \"city\": {\n    \"names\": \"en-us: name\"\n  },\n  \"country\": {\n    \"names\": \"en-us: name\"\n  },\n  \"location\": {},\n  \"names\": \"en-us: name\",\n  \"state\": {\n    \"names\": \"en-us: name\"\n  }\n}",
			"description": "Place",
			"routing": {
				"send": {
					"property": "place",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event"
					]
				}
			}
		},
		{
			"displayName": "Please Notes",
			"name": "pleaseNotes",
			"type": "json",
			"default": "\"en-us: note\"",
			"description": "Any notes related to the event - multi-lingual fields",
			"routing": {
				"send": {
					"property": "pleaseNotes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event"
					]
				}
			}
		},
		{
			"displayName": "Price Ranges",
			"name": "priceRanges",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Price ranges of this event",
			"routing": {
				"send": {
					"property": "priceRanges",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event"
					]
				}
			}
		},
		{
			"displayName": "Promoter",
			"name": "promoter",
			"type": "json",
			"default": "{\n  \"descriptions\": \"en-us: description\",\n  \"names\": \"en-us: name\"\n}",
			"description": "Promoter",
			"routing": {
				"send": {
					"property": "promoter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event"
					]
				}
			}
		},
		{
			"displayName": "Public Visibility",
			"name": "publicVisibility",
			"type": "json",
			"default": "{\n  \"visible\": false\n}",
			"description": "The class defines the public visibility period on the Discovery/Publish API.",
			"routing": {
				"send": {
					"property": "publicVisibility",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event"
					]
				}
			}
		},
		{
			"displayName": "References",
			"name": "references",
			"type": "json",
			"default": "\"sourceName: id\"",
			"description": "References of this entity in an other system. Reference is the exact same entity",
			"routing": {
				"send": {
					"property": "references",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event"
					]
				}
			}
		},
		{
			"displayName": "Relationships",
			"name": "relationships",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Relationships on the entity, like if the entity is a duplicate of another one",
			"routing": {
				"send": {
					"property": "relationships",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event"
					]
				}
			}
		},
		{
			"displayName": "Sales",
			"name": "sales",
			"type": "json",
			"default": "{\n  \"presales\": [\n    {\n      \"descriptions\": \"en-us: description\",\n      \"names\": \"en-us: name\"\n    }\n  ],\n  \"public\": {\n    \"startTBD\": false\n  }\n}",
			"description": "Event's Sales Dates",
			"routing": {
				"send": {
					"property": "sales",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event"
					]
				}
			}
		},
		{
			"displayName": "Source",
			"name": "source",
			"type": "json",
			"default": "{}",
			"description": "Source",
			"routing": {
				"send": {
					"property": "source",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event"
					]
				}
			}
		},
		{
			"displayName": "Test",
			"name": "test",
			"type": "boolean",
			"default": false,
			"description": "Indicate if this is a test entity, by default test entities won't appear in discovery API",
			"routing": {
				"send": {
					"property": "test",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "event",
			"description": "Type of the entity",
			"options": [
				{
					"name": "Event",
					"value": "event"
				},
				{
					"name": "Venue",
					"value": "venue"
				},
				{
					"name": "Attraction",
					"value": "attraction"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event"
					]
				}
			}
		},
		{
			"displayName": "Units",
			"name": "units",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "units",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event"
					]
				}
			}
		},
		{
			"displayName": "Url",
			"name": "url",
			"type": "string",
			"default": "",
			"description": "URL of a web site detail page of the entity",
			"routing": {
				"send": {
					"property": "url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event"
					]
				}
			}
		},
		{
			"displayName": "Venue",
			"name": "venue",
			"type": "json",
			"default": "{\n  \"accessibleSeatingDetails\": \"en-us:seatingDetails\",\n  \"active\": false,\n  \"additionalInfos\": \"en-us: additionalInfo\",\n  \"address\": {\n    \"line1s\": \"en-us: line1\",\n    \"line2s\": \"en-us:line2\",\n    \"line3s\": \"en-us:line3\"\n  },\n  \"boxOfficeInfo\": {\n    \"acceptedPaymentDetails\": \"en-us:paymentDetails\",\n    \"openHoursDetails\": \"en-us:openHours\",\n    \"phoneNumberDetails\": \"en-us:phoneNumbers\",\n    \"willCallDetails\": \"en-us:willCall\"\n  },\n  \"city\": {\n    \"names\": \"en-us: name\"\n  },\n  \"country\": {\n    \"names\": \"en-us: name\"\n  },\n  \"descriptions\": \"en-us: description\",\n  \"discoverable\": false,\n  \"dma\": [\n    {}\n  ],\n  \"generalInfo\": {\n    \"childRules\": \"en-us: rule\",\n    \"generalRules\": \"en-us: rule\"\n  },\n  \"images\": [\n    {\n      \"domains\": [\n        null\n      ],\n      \"fallback\": false\n    }\n  ],\n  \"location\": {},\n  \"markets\": [\n    {}\n  ],\n  \"names\": \"en-us: name\",\n  \"parkingDetails\": \"en-us:parkingDetails\",\n  \"references\": \"sourceName: id\",\n  \"relationships\": [\n    null\n  ],\n  \"social\": {\n    \"twitter\": {\n      \"handle\": \"@a Twitter handle exampe\",\n      \"hashtags\": \"#hashtag example #hashtag another example\"\n    }\n  },\n  \"source\": {},\n  \"state\": {\n    \"names\": \"en-us: name\"\n  },\n  \"test\": false\n}",
			"description": "Venue",
			"routing": {
				"send": {
					"property": "venue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "version",
			"type": "number",
			"default": 0,
			"description": "Version of the entity. Version is to avoid updated an entity with an older version",
			"routing": {
				"send": {
					"property": "version",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event"
					]
				}
			}
		},
		{
			"displayName": "PATCH /publish/v2/events/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Patch Event"
					]
				}
			}
		},
		{
			"displayName": "Id",
			"name": "id",
			"required": true,
			"description": "ID of the event the patch will be applied",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Patch Event"
					]
				}
			}
		},
		{
			"displayName": "TMPS Correlation Id",
			"name": "TMPS-Correlation-Id",
			"required": true,
			"description": "Unique correlation id to be able to trace the request in our system",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"TMPS-Correlation-Id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Patch Event"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Changes",
			"name": "changes",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "List of changes to apply to the related entity",
			"routing": {
				"send": {
					"property": "changes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Patch Event"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Related Entity Id",
			"name": "relatedEntityId",
			"type": "string",
			"default": "",
			"description": "Id of the entity to apply the augmentation data.",
			"routing": {
				"send": {
					"property": "relatedEntityId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Patch Event"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Related Entity Type",
			"name": "relatedEntityType",
			"type": "options",
			"default": "event",
			"description": "The type of the entity to apply the augmentation data.",
			"options": [
				{
					"name": "Event",
					"value": "event"
				},
				{
					"name": "Attraction",
					"value": "attraction"
				},
				{
					"name": "Venue",
					"value": "venue"
				}
			],
			"routing": {
				"send": {
					"property": "relatedEntityType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Patch Event"
					]
				}
			}
		},
		{
			"displayName": "Score",
			"name": "score",
			"type": "number",
			"default": 0,
			"description": "The confidence (%) level of the accuracy of this augmention data. 100 is the better",
			"routing": {
				"send": {
					"property": "score",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Patch Event"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source",
			"name": "source",
			"type": "string",
			"default": "",
			"description": "The source where the augementation data came from",
			"routing": {
				"send": {
					"property": "source",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Patch Event"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Version Number",
			"name": "versionNumber",
			"type": "number",
			"default": 0,
			"description": "Vesion of this augmentation data. This field is to avoid updating entity with old data. ",
			"routing": {
				"send": {
					"property": "versionNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Patch Event"
					]
				}
			}
		},
		{
			"displayName": "POST /publish/v2/events/{id}/videos",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event Videos"
					]
				}
			}
		},
		{
			"displayName": "Id",
			"name": "id",
			"required": true,
			"description": "ID of the event the video is linked to",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event Videos"
					]
				}
			}
		},
		{
			"displayName": "TMPS Correlation Id",
			"name": "TMPS-Correlation-Id",
			"required": true,
			"description": "Unique correlation id to be able to trace the request in our system",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"TMPS-Correlation-Id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event Videos"
					]
				}
			}
		},
		{
			"displayName": "Embed Url",
			"name": "embedUrl",
			"type": "string",
			"default": "",
			"description": "The url of the embeded video",
			"routing": {
				"send": {
					"property": "embedUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event Videos"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Licensing Information",
			"name": "licensingInformation",
			"type": "json",
			"default": "{\n  \"regionRestriction\": {\n    \"allowed\": [\n      null\n    ]\n  }\n}",
			"description": "This class defines an entitlement data on the Publish API",
			"routing": {
				"send": {
					"property": "licensingInformation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event Videos"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source",
			"name": "source",
			"type": "json",
			"default": "{}",
			"description": "Source",
			"routing": {
				"send": {
					"property": "source",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event Videos"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Url",
			"name": "url",
			"type": "string",
			"default": "",
			"description": "The url of the video",
			"routing": {
				"send": {
					"property": "url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Event Videos"
					]
				}
			}
		},
		{
			"displayName": "POST /publish/v2/extensions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Extension"
					]
				}
			}
		},
		{
			"displayName": "TMPS Correlation Id",
			"name": "TMPS-Correlation-Id",
			"required": true,
			"description": "Unique correlation id to be able to trace the request in our system",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"TMPS-Correlation-Id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Extension"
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
			"description": "The actual information to add to the entity",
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
						"Default"
					],
					"operation": [
						"Publish Extension"
					]
				}
			}
		},
		{
			"displayName": "Related Entity Id",
			"name": "relatedEntityId",
			"type": "string",
			"default": "",
			"description": "Id of the entity to add this extionsion to. If the relatedEntityId is Null, a relatedEntitySource MUST be provided",
			"routing": {
				"send": {
					"property": "relatedEntityId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Extension"
					]
				}
			}
		},
		{
			"displayName": "Related Entity Source",
			"name": "relatedEntitySource",
			"type": "json",
			"default": "{}",
			"description": "Source",
			"routing": {
				"send": {
					"property": "relatedEntitySource",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Extension"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Related Entity Type",
			"name": "relatedEntityType",
			"type": "options",
			"default": "event",
			"description": "The type of the entity to add this extensions to",
			"options": [
				{
					"name": "Event",
					"value": "event"
				},
				{
					"name": "Venue",
					"value": "venue"
				},
				{
					"name": "Attraction",
					"value": "attraction"
				}
			],
			"routing": {
				"send": {
					"property": "relatedEntityType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Extension"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source",
			"name": "source",
			"type": "string",
			"default": "",
			"description": "Source of the extension, where it came from",
			"routing": {
				"send": {
					"property": "source",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Extension"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "string",
			"default": "",
			"description": "The type of the extension. This represent the data sent",
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Extension"
					]
				}
			}
		},
		{
			"displayName": "Version Number",
			"name": "versionNumber",
			"type": "number",
			"default": 0,
			"description": "Version of the extensions. Version is to prevent to override an extension with an older one",
			"routing": {
				"send": {
					"property": "versionNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Extension"
					]
				}
			}
		},
		{
			"displayName": "POST /publish/v2/venues",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Venue"
					]
				}
			}
		},
		{
			"displayName": "TMPS Correlation Id",
			"name": "TMPS-Correlation-Id",
			"required": true,
			"description": "Unique correlation id to be able to trace the request in our system",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"TMPS-Correlation-Id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Venue"
					]
				}
			}
		},
		{
			"displayName": "Accessible Seating Details",
			"name": "accessibleSeatingDetails",
			"type": "json",
			"default": "\"en-us:seatingDetails\"",
			"description": "Venue accessible seating details - multi-lingual fields",
			"routing": {
				"send": {
					"property": "accessibleSeatingDetails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Venue"
					]
				}
			}
		},
		{
			"displayName": "Active",
			"name": "active",
			"type": "boolean",
			"default": false,
			"description": "Indicate if the entity is active, inactive entity won't appear in Discovery API",
			"routing": {
				"send": {
					"property": "active",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Venue"
					]
				}
			}
		},
		{
			"displayName": "Additional Infos",
			"name": "additionalInfos",
			"type": "json",
			"default": "\"en-us: additionalInfo\"",
			"description": "Additional informations of the entity - multi-lingual fields",
			"routing": {
				"send": {
					"property": "additionalInfos",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Venue"
					]
				}
			}
		},
		{
			"displayName": "Address",
			"name": "address",
			"type": "json",
			"default": "{\n  \"line1s\": \"en-us: line1\",\n  \"line2s\": \"en-us:line2\",\n  \"line3s\": \"en-us:line3\"\n}",
			"description": "Address",
			"routing": {
				"send": {
					"property": "address",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Venue"
					]
				}
			}
		},
		{
			"displayName": "Box Office Info",
			"name": "boxOfficeInfo",
			"type": "json",
			"default": "{\n  \"acceptedPaymentDetails\": \"en-us:paymentDetails\",\n  \"openHoursDetails\": \"en-us:openHours\",\n  \"phoneNumberDetails\": \"en-us:phoneNumbers\",\n  \"willCallDetails\": \"en-us:willCall\"\n}",
			"description": "Venue box office information",
			"routing": {
				"send": {
					"property": "boxOfficeInfo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Venue"
					]
				}
			}
		},
		{
			"displayName": "City",
			"name": "city",
			"type": "json",
			"default": "{\n  \"names\": \"en-us: name\"\n}",
			"description": "City",
			"routing": {
				"send": {
					"property": "city",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Venue"
					]
				}
			}
		},
		{
			"displayName": "Country",
			"name": "country",
			"type": "json",
			"default": "{\n  \"names\": \"en-us: name\"\n}",
			"description": "Country",
			"routing": {
				"send": {
					"property": "country",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Venue"
					]
				}
			}
		},
		{
			"displayName": "Currency",
			"name": "currency",
			"type": "string",
			"default": "",
			"description": "Default currency of ticket prices for events in this venue",
			"routing": {
				"send": {
					"property": "currency",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Venue"
					]
				}
			}
		},
		{
			"displayName": "Descriptions",
			"name": "descriptions",
			"type": "json",
			"default": "\"en-us: description\"",
			"description": "Descriptions of the entity - multi-lingual fields",
			"routing": {
				"send": {
					"property": "descriptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Venue"
					]
				}
			}
		},
		{
			"displayName": "Discoverable",
			"name": "discoverable",
			"type": "boolean",
			"default": false,
			"description": "True if the entity is dicoverable in discovery API",
			"routing": {
				"send": {
					"property": "discoverable",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Venue"
					]
				}
			}
		},
		{
			"displayName": "Distance",
			"name": "distance",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "distance",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Venue"
					]
				}
			}
		},
		{
			"displayName": "Dma",
			"name": "dma",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "The list of associated DMAs (Designated Market Areas) of the venue",
			"routing": {
				"send": {
					"property": "dma",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Venue"
					]
				}
			}
		},
		{
			"displayName": "General Info",
			"name": "generalInfo",
			"type": "json",
			"default": "{\n  \"childRules\": \"en-us: rule\",\n  \"generalRules\": \"en-us: rule\"\n}",
			"description": "Venue general information",
			"routing": {
				"send": {
					"property": "generalInfo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Venue"
					]
				}
			}
		},
		{
			"displayName": "Images",
			"name": "images",
			"type": "json",
			"default": "[\n  {\n    \"domains\": [\n      null\n    ],\n    \"fallback\": false\n  }\n]",
			"description": "Images of the entity",
			"routing": {
				"send": {
					"property": "images",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Venue"
					]
				}
			}
		},
		{
			"displayName": "Location",
			"name": "location",
			"type": "json",
			"default": "{}",
			"description": "Location",
			"routing": {
				"send": {
					"property": "location",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Venue"
					]
				}
			}
		},
		{
			"displayName": "Markets",
			"name": "markets",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Markets of the venue",
			"routing": {
				"send": {
					"property": "markets",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Venue"
					]
				}
			}
		},
		{
			"displayName": "Names",
			"name": "names",
			"type": "json",
			"default": "\"en-us: name\"",
			"description": "Names of the entity - multi-lingual fields",
			"routing": {
				"send": {
					"property": "names",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Venue"
					]
				}
			}
		},
		{
			"displayName": "Parking Details",
			"name": "parkingDetails",
			"type": "json",
			"default": "\"en-us:parkingDetails\"",
			"description": "Venue parking info - multi-lingual fields",
			"routing": {
				"send": {
					"property": "parkingDetails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Venue"
					]
				}
			}
		},
		{
			"displayName": "Postal Code",
			"name": "postalCode",
			"type": "string",
			"default": "",
			"description": "Postal code / zipcode of the venue",
			"routing": {
				"send": {
					"property": "postalCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Venue"
					]
				}
			}
		},
		{
			"displayName": "References",
			"name": "references",
			"type": "json",
			"default": "\"sourceName: id\"",
			"description": "References of this entity in an other system. Reference is the exact same entity",
			"routing": {
				"send": {
					"property": "references",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Venue"
					]
				}
			}
		},
		{
			"displayName": "Relationships",
			"name": "relationships",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Relationships on the entity, like if the entity is a duplicate of another one",
			"routing": {
				"send": {
					"property": "relationships",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Venue"
					]
				}
			}
		},
		{
			"displayName": "Social",
			"name": "social",
			"type": "json",
			"default": "{\n  \"twitter\": {\n    \"handle\": \"@a Twitter handle exampe\",\n    \"hashtags\": \"#hashtag example #hashtag another example\"\n  }\n}",
			"description": "Social networks data",
			"routing": {
				"send": {
					"property": "social",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Venue"
					]
				}
			}
		},
		{
			"displayName": "Source",
			"name": "source",
			"type": "json",
			"default": "{}",
			"description": "Source",
			"routing": {
				"send": {
					"property": "source",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Venue"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"type": "json",
			"default": "{\n  \"names\": \"en-us: name\"\n}",
			"description": "State",
			"routing": {
				"send": {
					"property": "state",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Venue"
					]
				}
			}
		},
		{
			"displayName": "Test",
			"name": "test",
			"type": "boolean",
			"default": false,
			"description": "Indicate if this is a test entity, by default test entities won't appear in discovery API",
			"routing": {
				"send": {
					"property": "test",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Venue"
					]
				}
			}
		},
		{
			"displayName": "Timezone",
			"name": "timezone",
			"type": "string",
			"default": "",
			"description": "Timezone of the venue",
			"routing": {
				"send": {
					"property": "timezone",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Venue"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "event",
			"description": "Type of the entity",
			"options": [
				{
					"name": "Event",
					"value": "event"
				},
				{
					"name": "Venue",
					"value": "venue"
				},
				{
					"name": "Attraction",
					"value": "attraction"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Venue"
					]
				}
			}
		},
		{
			"displayName": "Units",
			"name": "units",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "units",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Venue"
					]
				}
			}
		},
		{
			"displayName": "Url",
			"name": "url",
			"type": "string",
			"default": "",
			"description": "URL of a web site detail page of the entity",
			"routing": {
				"send": {
					"property": "url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Venue"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "version",
			"type": "number",
			"default": 0,
			"description": "Version of the entity. Version is to avoid updated an entity with an older version",
			"routing": {
				"send": {
					"property": "version",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Venue"
					]
				}
			}
		},
		{
			"displayName": "PATCH /publish/v2/venues/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Patch Venue"
					]
				}
			}
		},
		{
			"displayName": "Id",
			"name": "id",
			"required": true,
			"description": "ID of the venue the patch will be applied",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Patch Venue"
					]
				}
			}
		},
		{
			"displayName": "TMPS Correlation Id",
			"name": "TMPS-Correlation-Id",
			"required": true,
			"description": "Unique correlation id to be able to trace the request in our system",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"TMPS-Correlation-Id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Patch Venue"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Changes",
			"name": "changes",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "List of changes to apply to the related entity",
			"routing": {
				"send": {
					"property": "changes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Patch Venue"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Related Entity Id",
			"name": "relatedEntityId",
			"type": "string",
			"default": "",
			"description": "Id of the entity to apply the augmentation data.",
			"routing": {
				"send": {
					"property": "relatedEntityId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Patch Venue"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Related Entity Type",
			"name": "relatedEntityType",
			"type": "options",
			"default": "event",
			"description": "The type of the entity to apply the augmentation data.",
			"options": [
				{
					"name": "Event",
					"value": "event"
				},
				{
					"name": "Attraction",
					"value": "attraction"
				},
				{
					"name": "Venue",
					"value": "venue"
				}
			],
			"routing": {
				"send": {
					"property": "relatedEntityType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Patch Venue"
					]
				}
			}
		},
		{
			"displayName": "Score",
			"name": "score",
			"type": "number",
			"default": 0,
			"description": "The confidence (%) level of the accuracy of this augmention data. 100 is the better",
			"routing": {
				"send": {
					"property": "score",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Patch Venue"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source",
			"name": "source",
			"type": "string",
			"default": "",
			"description": "The source where the augementation data came from",
			"routing": {
				"send": {
					"property": "source",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Patch Venue"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Version Number",
			"name": "versionNumber",
			"type": "number",
			"default": 0,
			"description": "Vesion of this augmentation data. This field is to avoid updating entity with old data. ",
			"routing": {
				"send": {
					"property": "versionNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Patch Venue"
					]
				}
			}
		},
];
