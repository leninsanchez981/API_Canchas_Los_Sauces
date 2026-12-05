import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';

import { Reserva } from '../interfaces/reserva.interface.js';

@Injectable()
export class ReservasService {
  private reservas: Reserva[] = [
    {
      id: 1,
      canchaId: 1,
      cliente: 'Liga barrial Sauces',
      fecha: '2026-11-28',
      horaInicio: 18,
      duracion: 2,
    },
  ];

  private siguienteId = 2;

  findOne(id: number): Reserva {
    const reserva = this.reservas.find((item) => item.id === id);

    if (!reserva) {
      throw new NotFoundException('Reserva no encontrada');
    }

    return reserva;
  }

  findByCanchaAndFecha(canchaId: number, fecha: string): Reserva[] {
    return this.reservas.filter(
      (reserva) =>
        reserva.canchaId === canchaId && reserva.fecha === fecha,
    );
  }

  create(
    canchaId: number,
    cliente: string,
    fecha: string,
    horaInicio: number,
    duracion: number,
  ): Reserva {
    if (
      !cliente?.trim() ||
      !/^\d{4}-\d{2}-\d{2}$/.test(fecha) ||
      !Number.isInteger(horaInicio) ||
      !Number.isInteger(duracion) ||
      duracion <= 0 ||
      horaInicio < 0 ||
      horaInicio + duracion > 24
    ) {
      throw new BadRequestException('Datos de reserva inválidos');
    }

    const horaFin = horaInicio + duracion;

    const ocupado = this.reservas.some((reserva) => {
      if (reserva.canchaId !== canchaId || reserva.fecha !== fecha) {
        return false;
      }

      const finExistente = reserva.horaInicio + reserva.duracion;

      return (
        horaInicio < finExistente &&
        horaFin > reserva.horaInicio
      );
    });

    if (ocupado) {
      throw new ConflictException('La cancha ya está reservada en ese horario');
    }

    const nuevaReserva: Reserva = {
      id: this.siguienteId++,
      canchaId,
      cliente: cliente.trim(),
      fecha,
      horaInicio,
      duracion,
    };

    this.reservas.push(nuevaReserva);

    return nuevaReserva;
  }

  updateHora(id: number, nuevaHora: number): Reserva {
    const reserva = this.findOne(id);

    if (
      !Number.isInteger(nuevaHora) ||
      nuevaHora < 0 ||
      nuevaHora + reserva.duracion > 24
    ) {
      throw new BadRequestException('Hora de inicio inválida');
    }

    const horaFin = nuevaHora + reserva.duracion;

    const ocupado = this.reservas.some((otra) => {
      if (
        otra.id === id ||
        otra.canchaId !== reserva.canchaId ||
        otra.fecha !== reserva.fecha
      ) {
        return false;
      }

      const finExistente = otra.horaInicio + otra.duracion;

      return (
        nuevaHora < finExistente &&
        horaFin > otra.horaInicio
      );
    });

    if (ocupado) {
      throw new ConflictException('La cancha ya está reservada en ese horario');
    }

    reserva.horaInicio = nuevaHora;

    return reserva;
  }

  remove(id: number): void {
    const indice = this.reservas.findIndex((item) => item.id === id);

    if (indice === -1) {
      throw new NotFoundException('Reserva no encontrada');
    }

    this.reservas.splice(indice, 1);
  }
}
