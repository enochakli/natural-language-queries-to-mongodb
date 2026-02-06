import { Chat } from "../interfaces/chat.interface";
import { QueryOutput } from "../models/query-output.model";

export const mockChats = {
    '0': {
        id: '0',
        title: 'Department Managers',
        messages: [
            {
                user: true,
                content: 'Who are the managers for each department?',
            },
            {
                user: false,
                content: 'There are 3 managers, one for each department. '
                    + 'John Smith manages Finance, Jane Doe manages Public '
                    + 'Relations, and Erik Kurtz manages Human Resources.',
                output: [
                    new QueryOutput(
                        'Who are the managers for each department?',
                        'db.employee.aggregate([{\n' +
                            '  {\n' +
                            '    $lookup: {\n' +
                            '      from: "Department",\n' +
                            '      localField: "ssn",\n' +
                            '      foreignField: "mgrssn",\n' +
                            '      as: "managed_department"\n' +
                            '    }\n' +
                            '  },\n' +
                            '  {\n' +
                            '    $project: {\n' +
                            '      fname: 1,\n' +
                            '      minit: 1,\n' +
                            '      lname: 1,\n' +
                            '      dname: "$managed_department.dname"\n' +
                            '    }\n' +
                            '  }\n' +
                            ']};'
                            ,
                        [
                            ['fname', 'minit', 'lname', 'dname'],
                            ['John', 'A', 'Smith', 'Finance'],
                            ['Jane', 'B', 'Doe', 'Public Relations'],
                            ['Erik', 'C', 'Kurtz', 'Human Resources'],
                        ],
                    ),
                ],
            },
        ],
        loading: false,
        error: null,
    }
}
