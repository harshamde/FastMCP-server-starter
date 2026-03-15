export interface IAnyInterface {
    [key: string]: any;
}

export interface IMCPConfig {
    name: string;
    version: `${number}.${number}.${number}`;
    port: number;
}
