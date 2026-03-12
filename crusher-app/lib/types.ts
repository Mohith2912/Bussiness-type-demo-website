export type Role = 'OWNER' | 'MANAGER' | 'ACCOUNTANT';

export interface User {
    id: string;
    username: string;
    password: string; // Note: Stored as plain text for this prototype as per plan
    role: Role;
    name: string;
    subscription_status?: 'ACTIVE' | 'PENDING' | 'N/A';
}

export interface Lorry {
    id: string;
    number: string;
    status: 'AVAILABLE' | 'ON_TRIP' | 'MAINTENANCE';
}

export interface Driver {
    id: string;
    name: string;
    phone: string;
    status: 'AVAILABLE' | 'ON_TRIP' | 'LEAVE';
}

export type MaterialType = 'M_SAND' | 'P_SAND' | 'DUST' | 'CHIPS_20MM' | 'CHIPS_40MM' | 'GRAVEL' | 'BOULDERS';

export type TripStatus = 'PENDING_MANAGER' | 'PENDING_OWNER' | 'APPROVED';

export interface Trip {
    id: string;
    lorryId: string;
    driverId: string;
    material: MaterialType;
    departureTime: string;
    departurePlace: string;
    arrivalPlace: string;
    arrivalTime?: string;
    loadCount: number;
    dieselLiters: number;
    dieselCost: number;
    dieselBillUrl?: string;
    status: TripStatus;
    createDate: string;
    createdBy: string; // Accountant ID
}

export interface DbSchema {
    users: User[];
    lorries: Lorry[];
    drivers: Driver[];
    trips: Trip[];
}
