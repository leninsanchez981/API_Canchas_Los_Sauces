
import { Test, TestingModule } from '@nestjs/testing';
import { ReservasController } from './reservas.controller.js';
import { ReservasService } from './reservas.service.js';
import { CanchasService } from '../canchas/canchas.service.js';

describe('ReservasController', () => {
  let controller: ReservasController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ReservasController],
      providers: [ReservasService, CanchasService],
    }).compile();

    controller = module.get<ReservasController>(ReservasController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
