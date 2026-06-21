import type { Request, Response } from 'express';
export declare function create(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
export declare function getOrderById(req: Request, res: Response): Promise<void>;
export declare function list(req: Request, res: Response): Promise<void>;
