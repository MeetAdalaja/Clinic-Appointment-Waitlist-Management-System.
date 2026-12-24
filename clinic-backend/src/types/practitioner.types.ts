export interface PractitionerInput {
    name: string;
    email: string;
    phone: string;
}

export interface Practitioner extends PractitionerInput {
    id: string;
    created_at: Date;
}