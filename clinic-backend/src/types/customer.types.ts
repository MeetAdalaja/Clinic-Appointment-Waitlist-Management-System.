export interface CustomerInput {
    name: string;
    email: string;
    phone: string;
}

export interface Customer extends CustomerInput {
    id: string;
    created_at: Date;
}