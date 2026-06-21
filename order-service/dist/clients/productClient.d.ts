export interface Product {
    id: number;
    name: string;
    price: number;
    stock: number;
}
export declare function getProduct(productId: number): Promise<Product | null>;
