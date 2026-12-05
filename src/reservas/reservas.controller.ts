import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Query,
  Body,
  Res,
  BadRequestException,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import type { Response } from 'express';
import { ReservasService } from './reservas.service.js';
import { CanchasService } from '../canchas/canchas.service.js';

@Controller()
export class ReservasController {
  constructor(
    private readonly reservasService: ReservasService,
    private readonly canchasService: CanchasService,
  ) {}

  /**
   * Metodo: GET
   * Ruta: /canchas/:id/reservas?fecha=AAAA-MM-DD
   * Descripcion: Consulta las reservas de una cancha en una fecha.
   * Respuestas: 200 OK, 400 Bad Request, 404 Not Found.
   */
  @Get('canchas/:id/reservas')
  findByCanchaAndFecha(
    @Param('id') id: string,
    @Query('fecha') fecha: string,
  ) {
    if (!/^\d+$/.test(id)) {
      throw new BadRequestException('El ID debe ser numérico');
    }

    if (!fecha || !/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
      throw new BadRequestException('Debe proporcionar una fecha válida');
    }

    const canchaId = Number(id);
    this.canchasService.findOne(canchaId);

    return this.reservasService.findByCanchaAndFecha(canchaId, fecha);
  }

  /**
   * Metodo: POST
   * Ruta: /canchas/:id/reservas
   * Descripcion: Registra una nueva reserva y devuelve su ubicacion en Location.
   * Respuestas: 201 Created, 400 Bad Request, 404 Not Found, 409 Conflict.
   */
  @Post('canchas/:id/reservas')
  create(
    @Param('id') id: string,
    @Body()
    body: {
      cliente: string;
      fecha: string;
      horaInicio: number;
      duracion: number;
    },
    @Res({ passthrough: true }) response: Response,
  ) {
    if (!/^\d+$/.test(id)) {
      throw new BadRequestException('El ID debe ser numérico');
    }

    const canchaId = Number(id);
    const cancha = this.canchasService.findOne(canchaId);

    const reserva = this.reservasService.create(
      canchaId,
      body?.cliente,
      body?.fecha,
      body?.horaInicio,
      body?.duracion,
    );

    response.setHeader('Location', `/reservas/${reserva.id}`);

    return {
      mensaje: 'Reserva creada correctamente',
      cancha: cancha.nombre,
      reserva,
    };
  }

  /**
   * Metodo: GET
   * Ruta: /reservas/:id
   * Descripcion: Consulta una reserva por su identificador.
   * Respuestas: 200 OK, 400 Bad Request, 404 Not Found.
   */
  @Get('reservas/:id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.reservasService.findOne(id);
  }

  /**
   * Metodo: PATCH
   * Ruta: /reservas/:id
   * Descripcion: Modifica la hora de inicio de una reserva.
   * Respuestas: 200 OK, 400 Bad Request, 404 Not Found, 409 Conflict.
   */
  @Patch('reservas/:id')
  updateHora(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: { horaInicio: number },
  ) {
    return this.reservasService.updateHora(id, body?.horaInicio);
  }

  /**
   * Metodo: DELETE
   * Ruta: /reservas/:id
   * Descripcion: Cancela una reserva.
   * Respuestas: 204 No Content, 400 Bad Request, 404 Not Found.
   */
  @Delete('reservas/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number) {
    this.reservasService.remove(id);
  }
}
