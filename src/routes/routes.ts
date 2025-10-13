/* tslint:disable */
/* eslint-disable */
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import type { TsoaRoute } from '@tsoa/runtime';
import {  fetchMiddlewares, ExpressTemplateService } from '@tsoa/runtime';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { ManagerController } from './../controllers/managerController';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { FoodController } from './../controllers/foodController';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { FeedRecordsController } from './../controllers/feedRecordController';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { EnclosureController } from './../controllers/enclosureController';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { AuthController } from './../controllers/authController';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { AnimalsController } from './../controllers/animalController';
import type { Request as ExRequest, Response as ExResponse, RequestHandler, Router } from 'express';

import {expressAuthentication} from "../middleware/auth"

// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

const models: TsoaRoute.Models = {
    "Role": {
        "dataType": "refEnum",
        "enums": ["Staff","Manager"],
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CreateManagerDto": {
        "dataType": "refObject",
        "properties": {
            "id": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "userName": {"dataType":"string","required":true},
            "role": {"ref":"Role","required":true},
            "password": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "updateManagerDto": {
        "dataType": "refObject",
        "properties": {
            "id": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "userName": {"dataType":"string","required":true},
            "role": {"ref":"Role","required":true},
            "password": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "TypeFood": {
        "dataType": "refEnum",
        "enums": ["Meat","Plant","Fish","Insect"],
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CreateFoodDto": {
        "dataType": "refObject",
        "properties": {
            "idFood": {"dataType":"string","required":true},
            "nameFood": {"dataType":"string","required":true},
            "typeFood": {"ref":"TypeFood","required":true},
            "caloriesPerUnit": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UpdateFoodDto": {
        "dataType": "refObject",
        "properties": {
            "idFood": {"dataType":"string","required":true},
            "nameFood": {"dataType":"string","required":true},
            "typeFood": {"ref":"TypeFood","required":true},
            "caloriesPerUnit": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CreateFeedRecordDto": {
        "dataType": "refObject",
        "properties": {
            "idFeedRecord": {"dataType":"string","required":true},
            "animalIdFeedRecord": {"dataType":"string","required":true},
            "foodId": {"dataType":"string","required":true},
            "quantity": {"dataType":"double","required":true},
            "feedAt": {"dataType":"datetime","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UpdateFeedRecordDto": {
        "dataType": "refObject",
        "properties": {
            "idFeedRecord": {"dataType":"string","required":true},
            "animalIdFeedRecord": {"dataType":"string","required":true},
            "foodId": {"dataType":"string","required":true},
            "quantity": {"dataType":"double","required":true},
            "feedAt": {"dataType":"datetime","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "Climate": {
        "dataType": "refEnum",
        "enums": ["Tropical","Desert","Aquatic","Temperate"],
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CreateEnclosureDto": {
        "dataType": "refObject",
        "properties": {
            "idEnclosure": {"dataType":"string","required":true},
            "nameEnclosure": {"dataType":"string","required":true},
            "areaSize": {"dataType":"string","required":true},
            "climate": {"ref":"Climate","required":true},
            "capacity": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UpdateEnclosureDto": {
        "dataType": "refObject",
        "properties": {
            "idEnclosure": {"dataType":"string","required":true},
            "nameEnclosure": {"dataType":"string","required":true},
            "areaSize": {"dataType":"string","required":true},
            "climate": {"ref":"Climate","required":true},
            "capacity": {"dataType":"double","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "LoginDto": {
        "dataType": "refObject",
        "properties": {
            "userName": {"dataType":"string","required":true},
            "password": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "Gender": {
        "dataType": "refEnum",
        "enums": ["Male","Female"],
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "HealthStatus": {
        "dataType": "refEnum",
        "enums": ["Healthy","Sick","Quarantined"],
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CreateAnimalDto": {
        "dataType": "refObject",
        "properties": {
            "id": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "age": {"dataType":"double","required":true},
            "species": {"dataType":"string","required":true},
            "gender": {"ref":"Gender","required":true},
            "weight": {"dataType":"double","required":true},
            "healthStatus": {"ref":"HealthStatus","required":true},
            "enclosureId": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UpdateAnimalDto": {
        "dataType": "refObject",
        "properties": {
            "id": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "age": {"dataType":"double","required":true},
            "species": {"dataType":"string","required":true},
            "gender": {"ref":"Gender","required":true},
            "weight": {"dataType":"double","required":true},
            "healthStatus": {"ref":"HealthStatus","required":true},
            "enclosureId": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
};
const templateService = new ExpressTemplateService(models, {"noImplicitAdditionalProperties":"throw-on-extras","bodyCoercion":true});

// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa




export function RegisterRoutes(app: Router) {

    // ###########################################################################################################
    //  NOTE: If you do not see routes for all of your controllers in this file, then you might not have informed tsoa of where to look
    //      Please look into the "controllerPathGlobs" config option described in the readme: https://github.com/lukeautry/tsoa
    // ###########################################################################################################


    
        const argsManagerController_CreateManager: Record<string, TsoaRoute.ParameterSchema> = {
                dto: {"in":"body","name":"dto","required":true,"ref":"CreateManagerDto"},
        };
        app.post('/api/v1/managers',
            authenticateMiddleware([{"bearerAuth":["Manager"]}]),
            ...(fetchMiddlewares<RequestHandler>(ManagerController)),
            ...(fetchMiddlewares<RequestHandler>(ManagerController.prototype.CreateManager)),

            async function ManagerController_CreateManager(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsManagerController_CreateManager, request, response });

                const controller = new ManagerController();

              await templateService.apiHandler({
                methodName: 'CreateManager',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: 201,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsManagerController_GetManager: Record<string, TsoaRoute.ParameterSchema> = {
        };
        app.get('/api/v1/managers',
            authenticateMiddleware([{"bearerAuth":[]}]),
            ...(fetchMiddlewares<RequestHandler>(ManagerController)),
            ...(fetchMiddlewares<RequestHandler>(ManagerController.prototype.GetManager)),

            async function ManagerController_GetManager(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsManagerController_GetManager, request, response });

                const controller = new ManagerController();

              await templateService.apiHandler({
                methodName: 'GetManager',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: 200,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsManagerController_PutFood: Record<string, TsoaRoute.ParameterSchema> = {
                id: {"in":"path","name":"id","required":true,"dataType":"string"},
                dto: {"in":"body","name":"dto","required":true,"ref":"updateManagerDto"},
        };
        app.put('/api/v1/managers/:id',
            authenticateMiddleware([{"bearerAuth":["Manager"]}]),
            ...(fetchMiddlewares<RequestHandler>(ManagerController)),
            ...(fetchMiddlewares<RequestHandler>(ManagerController.prototype.PutFood)),

            async function ManagerController_PutFood(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsManagerController_PutFood, request, response });

                const controller = new ManagerController();

              await templateService.apiHandler({
                methodName: 'PutFood',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: 200,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsManagerController_DeleteManager: Record<string, TsoaRoute.ParameterSchema> = {
                id: {"in":"path","name":"id","required":true,"dataType":"string"},
        };
        app.delete('/api/v1/managers/:id',
            authenticateMiddleware([{"bearerAuth":["Manager"]}]),
            ...(fetchMiddlewares<RequestHandler>(ManagerController)),
            ...(fetchMiddlewares<RequestHandler>(ManagerController.prototype.DeleteManager)),

            async function ManagerController_DeleteManager(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsManagerController_DeleteManager, request, response });

                const controller = new ManagerController();

              await templateService.apiHandler({
                methodName: 'DeleteManager',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: 200,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsFoodController_CreateFood: Record<string, TsoaRoute.ParameterSchema> = {
                dto: {"in":"body","name":"dto","required":true,"ref":"CreateFoodDto"},
        };
        app.post('/api/v1/foods',
            authenticateMiddleware([{"bearerAuth":["Manager"]}]),
            ...(fetchMiddlewares<RequestHandler>(FoodController)),
            ...(fetchMiddlewares<RequestHandler>(FoodController.prototype.CreateFood)),

            async function FoodController_CreateFood(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsFoodController_CreateFood, request, response });

                const controller = new FoodController();

              await templateService.apiHandler({
                methodName: 'CreateFood',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: 201,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsFoodController_GetFood: Record<string, TsoaRoute.ParameterSchema> = {
        };
        app.get('/api/v1/foods',
            authenticateMiddleware([{"bearerAuth":[]}]),
            ...(fetchMiddlewares<RequestHandler>(FoodController)),
            ...(fetchMiddlewares<RequestHandler>(FoodController.prototype.GetFood)),

            async function FoodController_GetFood(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsFoodController_GetFood, request, response });

                const controller = new FoodController();

              await templateService.apiHandler({
                methodName: 'GetFood',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: 200,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsFoodController_PutFood: Record<string, TsoaRoute.ParameterSchema> = {
                id: {"in":"path","name":"id","required":true,"dataType":"string"},
                dto: {"in":"body","name":"dto","required":true,"ref":"UpdateFoodDto"},
        };
        app.put('/api/v1/foods/:id',
            authenticateMiddleware([{"bearerAuth":["Manager"]}]),
            ...(fetchMiddlewares<RequestHandler>(FoodController)),
            ...(fetchMiddlewares<RequestHandler>(FoodController.prototype.PutFood)),

            async function FoodController_PutFood(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsFoodController_PutFood, request, response });

                const controller = new FoodController();

              await templateService.apiHandler({
                methodName: 'PutFood',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: 200,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsFoodController_DeleteFood: Record<string, TsoaRoute.ParameterSchema> = {
                id: {"in":"path","name":"id","required":true,"dataType":"string"},
        };
        app.delete('/api/v1/foods/:id',
            authenticateMiddleware([{"bearerAuth":["Manager"]}]),
            ...(fetchMiddlewares<RequestHandler>(FoodController)),
            ...(fetchMiddlewares<RequestHandler>(FoodController.prototype.DeleteFood)),

            async function FoodController_DeleteFood(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsFoodController_DeleteFood, request, response });

                const controller = new FoodController();

              await templateService.apiHandler({
                methodName: 'DeleteFood',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: 200,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsFeedRecordsController_CreateFeedRecord: Record<string, TsoaRoute.ParameterSchema> = {
                dto: {"in":"body","name":"dto","required":true,"ref":"CreateFeedRecordDto"},
        };
        app.post('/api/v1/feed_records',
            authenticateMiddleware([{"bearerAuth":["Staff","Manager"]}]),
            ...(fetchMiddlewares<RequestHandler>(FeedRecordsController)),
            ...(fetchMiddlewares<RequestHandler>(FeedRecordsController.prototype.CreateFeedRecord)),

            async function FeedRecordsController_CreateFeedRecord(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsFeedRecordsController_CreateFeedRecord, request, response });

                const controller = new FeedRecordsController();

              await templateService.apiHandler({
                methodName: 'CreateFeedRecord',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: 201,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsFeedRecordsController_GetFeedRecord: Record<string, TsoaRoute.ParameterSchema> = {
        };
        app.get('/api/v1/feed_records',
            authenticateMiddleware([{"bearerAuth":[]}]),
            ...(fetchMiddlewares<RequestHandler>(FeedRecordsController)),
            ...(fetchMiddlewares<RequestHandler>(FeedRecordsController.prototype.GetFeedRecord)),

            async function FeedRecordsController_GetFeedRecord(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsFeedRecordsController_GetFeedRecord, request, response });

                const controller = new FeedRecordsController();

              await templateService.apiHandler({
                methodName: 'GetFeedRecord',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: 200,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsFeedRecordsController_PutFeedRecord: Record<string, TsoaRoute.ParameterSchema> = {
                id: {"in":"path","name":"id","required":true,"dataType":"string"},
                dto: {"in":"body","name":"dto","required":true,"ref":"UpdateFeedRecordDto"},
        };
        app.put('/api/v1/feed_records/:id',
            authenticateMiddleware([{"bearerAuth":["Manager"]}]),
            ...(fetchMiddlewares<RequestHandler>(FeedRecordsController)),
            ...(fetchMiddlewares<RequestHandler>(FeedRecordsController.prototype.PutFeedRecord)),

            async function FeedRecordsController_PutFeedRecord(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsFeedRecordsController_PutFeedRecord, request, response });

                const controller = new FeedRecordsController();

              await templateService.apiHandler({
                methodName: 'PutFeedRecord',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: 200,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsFeedRecordsController_DeleteFeedRecord: Record<string, TsoaRoute.ParameterSchema> = {
                id: {"in":"path","name":"id","required":true,"dataType":"string"},
        };
        app.delete('/api/v1/feed_records/:id',
            authenticateMiddleware([{"bearerAuth":["Manager"]}]),
            ...(fetchMiddlewares<RequestHandler>(FeedRecordsController)),
            ...(fetchMiddlewares<RequestHandler>(FeedRecordsController.prototype.DeleteFeedRecord)),

            async function FeedRecordsController_DeleteFeedRecord(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsFeedRecordsController_DeleteFeedRecord, request, response });

                const controller = new FeedRecordsController();

              await templateService.apiHandler({
                methodName: 'DeleteFeedRecord',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: 200,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsEnclosureController_PostEnclosure: Record<string, TsoaRoute.ParameterSchema> = {
                dto: {"in":"body","name":"dto","required":true,"ref":"CreateEnclosureDto"},
        };
        app.post('/api/v1/enclosures',
            authenticateMiddleware([{"bearerAuth":["Manager"]}]),
            ...(fetchMiddlewares<RequestHandler>(EnclosureController)),
            ...(fetchMiddlewares<RequestHandler>(EnclosureController.prototype.PostEnclosure)),

            async function EnclosureController_PostEnclosure(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsEnclosureController_PostEnclosure, request, response });

                const controller = new EnclosureController();

              await templateService.apiHandler({
                methodName: 'PostEnclosure',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: 201,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsEnclosureController_GetEnclosure: Record<string, TsoaRoute.ParameterSchema> = {
        };
        app.get('/api/v1/enclosures',
            authenticateMiddleware([{"bearerAuth":[]}]),
            ...(fetchMiddlewares<RequestHandler>(EnclosureController)),
            ...(fetchMiddlewares<RequestHandler>(EnclosureController.prototype.GetEnclosure)),

            async function EnclosureController_GetEnclosure(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsEnclosureController_GetEnclosure, request, response });

                const controller = new EnclosureController();

              await templateService.apiHandler({
                methodName: 'GetEnclosure',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: 200,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsEnclosureController_PutEnclosure: Record<string, TsoaRoute.ParameterSchema> = {
                id: {"in":"path","name":"id","required":true,"dataType":"string"},
                dto: {"in":"body","name":"dto","required":true,"ref":"UpdateEnclosureDto"},
        };
        app.put('/api/v1/enclosures/:id',
            authenticateMiddleware([{"bearerAuth":["Manager"]}]),
            ...(fetchMiddlewares<RequestHandler>(EnclosureController)),
            ...(fetchMiddlewares<RequestHandler>(EnclosureController.prototype.PutEnclosure)),

            async function EnclosureController_PutEnclosure(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsEnclosureController_PutEnclosure, request, response });

                const controller = new EnclosureController();

              await templateService.apiHandler({
                methodName: 'PutEnclosure',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: 200,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsEnclosureController_DeleteEnclosure: Record<string, TsoaRoute.ParameterSchema> = {
                id: {"in":"path","name":"id","required":true,"dataType":"string"},
        };
        app.delete('/api/v1/enclosures/:id',
            authenticateMiddleware([{"bearerAuth":["Manager"]}]),
            ...(fetchMiddlewares<RequestHandler>(EnclosureController)),
            ...(fetchMiddlewares<RequestHandler>(EnclosureController.prototype.DeleteEnclosure)),

            async function EnclosureController_DeleteEnclosure(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsEnclosureController_DeleteEnclosure, request, response });

                const controller = new EnclosureController();

              await templateService.apiHandler({
                methodName: 'DeleteEnclosure',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: 200,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAuthController_login: Record<string, TsoaRoute.ParameterSchema> = {
                dto: {"in":"body","name":"dto","required":true,"ref":"LoginDto"},
        };
        app.post('/api/v1/auth/login',
            ...(fetchMiddlewares<RequestHandler>(AuthController)),
            ...(fetchMiddlewares<RequestHandler>(AuthController.prototype.login)),

            async function AuthController_login(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAuthController_login, request, response });

                const controller = new AuthController();

              await templateService.apiHandler({
                methodName: 'login',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: 200,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAnimalsController_PostAnimals: Record<string, TsoaRoute.ParameterSchema> = {
                dto: {"in":"body","name":"dto","required":true,"ref":"CreateAnimalDto"},
        };
        app.post('/api/v1/animals',
            authenticateMiddleware([{"bearerAuth":["Manager"]}]),
            ...(fetchMiddlewares<RequestHandler>(AnimalsController)),
            ...(fetchMiddlewares<RequestHandler>(AnimalsController.prototype.PostAnimals)),

            async function AnimalsController_PostAnimals(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAnimalsController_PostAnimals, request, response });

                const controller = new AnimalsController();

              await templateService.apiHandler({
                methodName: 'PostAnimals',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: 201,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAnimalsController_GetAnimals: Record<string, TsoaRoute.ParameterSchema> = {
        };
        app.get('/api/v1/animals',
            authenticateMiddleware([{"bearerAuth":[]}]),
            ...(fetchMiddlewares<RequestHandler>(AnimalsController)),
            ...(fetchMiddlewares<RequestHandler>(AnimalsController.prototype.GetAnimals)),

            async function AnimalsController_GetAnimals(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAnimalsController_GetAnimals, request, response });

                const controller = new AnimalsController();

              await templateService.apiHandler({
                methodName: 'GetAnimals',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: 200,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAnimalsController_PutAnimals: Record<string, TsoaRoute.ParameterSchema> = {
                id: {"in":"path","name":"id","required":true,"dataType":"string"},
                dto: {"in":"body","name":"dto","required":true,"ref":"UpdateAnimalDto"},
        };
        app.put('/api/v1/animals/:id',
            authenticateMiddleware([{"bearerAuth":["Manager"]}]),
            ...(fetchMiddlewares<RequestHandler>(AnimalsController)),
            ...(fetchMiddlewares<RequestHandler>(AnimalsController.prototype.PutAnimals)),

            async function AnimalsController_PutAnimals(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAnimalsController_PutAnimals, request, response });

                const controller = new AnimalsController();

              await templateService.apiHandler({
                methodName: 'PutAnimals',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: 200,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        const argsAnimalsController_DeleteAnimal: Record<string, TsoaRoute.ParameterSchema> = {
                id: {"in":"path","name":"id","required":true,"dataType":"string"},
        };
        app.delete('/api/v1/animals/:id',
            authenticateMiddleware([{"bearerAuth":["Manager"]}]),
            ...(fetchMiddlewares<RequestHandler>(AnimalsController)),
            ...(fetchMiddlewares<RequestHandler>(AnimalsController.prototype.DeleteAnimal)),

            async function AnimalsController_DeleteAnimal(request: ExRequest, response: ExResponse, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args: argsAnimalsController_DeleteAnimal, request, response });

                const controller = new AnimalsController();

              await templateService.apiHandler({
                methodName: 'DeleteAnimal',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: 200,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa


    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

    function authenticateMiddleware(security: TsoaRoute.Security[] = []) {
        return async function runAuthenticationMiddleware(request: any, response: any, next: any) {

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            // keep track of failed auth attempts so we can hand back the most
            // recent one.  This behavior was previously existing so preserving it
            // here
            const failedAttempts: any[] = [];
            const pushAndRethrow = (error: any) => {
                failedAttempts.push(error);
                throw error;
            };

            const secMethodOrPromises: Promise<any>[] = [];
            for (const secMethod of security) {
                if (Object.keys(secMethod).length > 1) {
                    const secMethodAndPromises: Promise<any>[] = [];

                    for (const name in secMethod) {
                        secMethodAndPromises.push(
                            expressAuthentication(request, name, secMethod[name])
                                .catch(pushAndRethrow)
                        );
                    }

                    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

                    secMethodOrPromises.push(Promise.all(secMethodAndPromises)
                        .then(users => { return users[0]; }));
                } else {
                    for (const name in secMethod) {
                        secMethodOrPromises.push(
                            expressAuthentication(request, name, secMethod[name])
                                .catch(pushAndRethrow)
                        );
                    }
                }
            }

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            try {
                request['user'] = await Promise.any(secMethodOrPromises);

                // Response was sent in middleware, abort
                if (response.writableEnded) {
                    return;
                }

                next();
            }
            catch(err) {
                // Show most recent error as response
                const error = failedAttempts.pop();
                error.status = error.status || 401;

                // Response was sent in middleware, abort
                if (response.writableEnded) {
                    return;
                }
                next(error);
            }

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        }
    }

    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
}

// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
