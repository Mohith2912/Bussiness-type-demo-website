import fs from 'fs';
import path from 'path';
import { DbSchema, User, Lorry, Driver, Trip } from './types';

const DB_PATH = path.join(process.cwd(), 'data.json');

const INITIAL_DB: DbSchema = {
    users: [],
    lorries: [],
    drivers: [],
    trips: []
};

function initDb() {
    if (!fs.existsSync(DB_PATH)) {
        fs.writeFileSync(DB_PATH, JSON.stringify(INITIAL_DB, null, 2));
    }
}

export function getDb(): DbSchema {
    initDb();
    const data = fs.readFileSync(DB_PATH, 'utf-8');
    try {
        return JSON.parse(data);
    } catch (e) {
        return INITIAL_DB;
    }
}

export function saveDb(data: DbSchema) {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

export const db = {
    data: getDb,
    update: saveDb
};
