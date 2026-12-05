import { Module } from '@nestjs/common';
import { ReservasController } from './reservas.controller.js';
import { ReservasService } from './reservas.service.js';
import { CanchasService } from '../canchas/canchas.service.js';

@Module({
  controllers: [ReservasController],
  providers: [ReservasService, CanchasService],
})
export class ReservasModule {}
