import { QueryOutput } from "../models/query-output.model";

export interface Message {
    user: boolean;
    content: string;
    output?: QueryOutput[];
}
