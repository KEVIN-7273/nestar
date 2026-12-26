import { Injectable } from '@nestjs/common';

@Injectable()
export class NestarBatchService {
	getHello(): string {
		return 'Welcome to NESTAR BATCH server!!!';
	}

	async batchRollback(): Promise<void> {
		console.log('batch Rollback');
	}

	async batchTopProperties(): Promise<void> {
		console.log('batch Properties');
	}

	async batchTopAgents(): Promise<void> {
		console.log('batch Agents');
	}
}
