
import { Injectable, NotFoundException } from '@nestjs/common';
import { Cancha } from '../interfaces/cancha.interface.js';

@Injectable()
export class CanchasService {
  private canchas: Cancha[] = [
    {
      id: 1,
      nombre: 'Cancha sintética 1',
      deporte: 'futbol',
      precioHora: 25,
    },
    {
      id: 2,
      nombre: 'Cancha sintética 2',
      deporte: 'futbol',
      precioHora: 25,
    },
    {
      id: 3,
      nombre: 'Coliseo',
      deporte: 'voley',
      precioHora: 15,
    },
  ];

  findAll(deporte?: string): Cancha[] {
    if (deporte) {
      return this.canchas.filter(
        (cancha) => cancha.deporte === deporte.toLowerCase(),
      );
    }

    return this.canchas;
  }

  findOne(id: number): Cancha {
    const cancha = this.canchas.find((item) => item.id === id);

    if (!cancha) {
      throw new NotFoundException('Cancha no encontrada');
    }

    return cancha;
  }
}
