import { Module } from '@nestjs/common';
import { CanchasModule } from './canchas/canchas.module.js';
import { ReservasModule } from './reservas/reservas.module.js';

@Module({
  imports: [CanchasModule, ReservasModule],
})
export class AppModule {}
