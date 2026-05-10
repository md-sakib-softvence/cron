import { HttpService } from '@nestjs/axios';
export declare class CronService {
    private readonly httpService;
    private readonly logger;
    constructor(httpService: HttpService);
    handleCron(): Promise<void>;
}
