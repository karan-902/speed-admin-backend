export type IPaginate<T, R> = {
    limit: number;
    data: T[];
    mapper: (data: T) => R;
};
