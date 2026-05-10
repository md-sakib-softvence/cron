import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { HttpService } from '@nestjs/axios';
import { lastValueFrom } from 'rxjs';

@Injectable()
export class CronService {
  private readonly logger = new Logger(CronService.name);

  constructor(private readonly httpService: HttpService) { }

  @Cron(CronExpression.EVERY_MINUTE)
  async handleCron() {
    this.logger.debug('Triggering notifications cron endpoint...');
    try {
      // Hit the Vercel cron endpoint
      const response = await lastValueFrom(
        this.httpService.get('https://send-notifications-with-firebase-murex.vercel.app/notifications/cron')
      );
      this.logger.log(`Success! Status: ${response.status}`);
    } catch (error) {
      this.logger.error(`Error triggering cron endpoint: ${error.message}`);
    }
  }
}
