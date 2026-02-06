export type RowData = { [key: string]: string }

export class QueryOutput {
    public columns: string[];
    public dataSource: RowData[]

    constructor(
        public userQuery: string,
        public rawQuery: string,
        public table: string[][],
    ) {
        this.columns = table[0];
        this.dataSource = [];
        table.forEach((row: string[], rowIdx: number) => {
            if(rowIdx == 0) return;
            const rowData: RowData = {}
            row.forEach((cell: string, cellIdx: number) => {
                rowData[this.columns[cellIdx]] = cell;
            });
            this.dataSource.push(rowData);
        });
    }
}
