import type { Request, Response } from 'express';
export declare function create(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
export declare function list(req: Request, res: Response): Promise<void>;
export declare function getProductById(req: Request, res: Response): Promise<void>;
